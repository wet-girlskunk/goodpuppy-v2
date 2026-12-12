import rateLimit from "express-rate-limit";
import { getClientIp } from "./clientIp";

export const authLimiter = rateLimit({ //logins
    windowMs: 15*60*1000, //15min
    limit: 10,
    standardHeaders:true,
    legacyHeaders:false,
    keyGenerator:getClientIp,
    handler: (req,res)=>{
        res.status(429).json({error:"rate_limited"})
    }
});

export const userLimiter = rateLimit({//limit by ip/user for signed in users, stop >60 give events in 1 minute etc
    windowMs: 1*60*1000, //1min
    limit: 100,
    standardHeaders:true,
    legacyHeaders:false,
    keyGenerator: (req) => req.userId ?? getClientIp(req),
    handler: (req,res)=>{
        res.status(429).json({error:"rate_limited"})
    }
})

export const sensitiveLimiter = rateLimit({
    windowMs: 5*60*1000,
    limit:5,
    standardHeaders:true,
    legacyHeaders: false,
    keyGenerator: (req) => req.userId ?? getClientIp(req),
    handler:(req, res)=>{
        res.status(429).json({error:"rate_limited"});
    }
})

export const updateCreateLimiter = rateLimit({
    windowMs: 10*60*1000,
    limit:50,
    standardHeaders:true,
    legacyHeaders: false,
    keyGenerator: (req) => req.userId ?? getClientIp(req),
    handler:(req, res)=>{
        res.status(429).json({error:"rate_limited"});
    }
})

export const getLimiter = rateLimit({
    windowMs: 1*60*1000,
    limit:500,
    standardHeaders:true,
    legacyHeaders: false,
    keyGenerator: (req) => req.userId ?? getClientIp(req),
    handler:(req, res)=>{
        res.status(429).json({error:"rate_limited"});
    }
})
