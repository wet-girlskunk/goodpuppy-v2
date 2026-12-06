// api entrypoint

import express from "express";
import cors from "cors";
import { attachAuth } from "./middleware/auth";
import authRoutes from "./routes/auth";
import ledgerRoutes from "./routes/ledger";
import groupRoutes from "./routes/groups";
import rewardRoutes from "./routes/rewards";


const app = express();
app.use(cors());
app.use(express.json());
app.set("trust proxy", 1); //we nede cf-connecting-ip from cloudflare to rate limit, it only goes thru a nat box and 1 haproxy so should survive intact
app.use(attachAuth);
app.use(authRoutes);
app.use(ledgerRoutes);
app.use(groupRoutes);
app.use(rewardRoutes);

app.listen(3000, () => console.log("api listening on :3000"));