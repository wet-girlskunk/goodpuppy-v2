//stolen from sblmn-edit-links login api. probably needs splitting into route files but just want it working first

import express, { type Request, type Response, type NextFunction } from 'express';
import session from 'express-session';
import * as client from 'openid-client';
import { roleOf, requireRole } from './auth';
import { usersRouter } from './routes/users';


const {
  ISSUER_URL,
  CLIENT_ID,
  CLIENT_SECRET,
  BASE_URL,
  SESSION_SECRET,
  PORT = '3001',
  NODE_ENV,
} = process.env as Record<string, string>;

for (const [k, v] of Object.entries({ ISSUER_URL, CLIENT_ID, CLIENT_SECRET, BASE_URL, SESSION_SECRET })) {
  if (!v) throw new Error(`missing env var ${k}`);
}

const isProd = NODE_ENV === 'production';
const REDIRECT_URI = `${BASE_URL}/auth/callback`;

declare module 'express-session' {
  interface SessionData {
    oidc?: { verifier: string; state: string }; // only exists mid-login
    user?: { sub: string; name: string; groups: string[] };
  }
}

const config = await client.discovery(new URL(ISSUER_URL), CLIENT_ID, CLIENT_SECRET);

const app = express();
app.set('trust proxy', 1); //behind haproxy in prod (needs x-forwarded-proto: https)
app.use(express.json());
app.use(
  session({
    name: 'gp_admin',
    secret: SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: isProd, 
      sameSite: 'lax', // must be lax, strict would drop the cookie on the redirect back from authentik
      maxAge: 1000 * 60 * 60 * 8,
    },
  }),
);


app.get('/status', (_req, res) => {
  res.json({ ok: true });
});

app.use((req: Request, res: Response, next: NextFunction) => {
  if (req.method !== 'GET' && req.method !== 'HEAD' && req.get('x-gp-admin') !== '1') {
    return res.status(403).json({ error: 'missing csrf header' });
  }
  next();
});

app.get('/auth/login', async (req, res) => {
  const verifier = client.randomPKCECodeVerifier();
  const state = client.randomState();
  req.session.oidc = { verifier, state };

  const url = client.buildAuthorizationUrl(config, {
    redirect_uri: REDIRECT_URI,
    scope: 'openid profile', 
    code_challenge: await client.calculatePKCECodeChallenge(verifier),
    code_challenge_method: 'S256',
    state,
  });

  req.session.save(() => res.redirect(url.href));
});

app.get('/auth/callback', async (req, res) => {
  const pending = req.session.oidc;
  if (!pending) return res.status(400).send('no login in progress, go to /auth/login');

  try {
    const tokens = await client.authorizationCodeGrant(config, new URL(`${BASE_URL}${req.originalUrl}`), {
      pkceCodeVerifier: pending.verifier,
      expectedState: pending.state,
    });
    const claims = tokens.claims();
    if (!claims) return res.status(400).send('no id token');

    const groups = Array.isArray(claims.groups) ? (claims.groups as string[]) : [];
    if (!roleOf(groups)) return res.status(403).send('not a member of sblmnladmin');

    req.session.regenerate((err) => {
      if (err) return res.status(500).send('session error');
      req.session.user = {
        sub: claims.sub,
        name: String(claims.preferred_username ?? claims.name ?? claims.sub),
        groups,
      };
      req.session.save(() => res.redirect('/'));
    });
  } catch (e) {
    console.error('oidc callback failed', e);
    res.status(400).send('login failed');
  }
});

app.post('/auth/logout', (req, res) => {
  req.session.destroy(() => {
    res.clearCookie('gp_admin');
    res.json({ ok: true });
  });
});

app.get('/api/me', requireRole('mod'), (req, res) => {
  const u = req.session.user!;
  res.json({ sub: u.sub, name: u.name, role: roleOf(u.groups) });
});

app.use('/api/users', usersRouter);

app.listen(Number(PORT), () => console.log(`admin-api listening on :${PORT}`));
