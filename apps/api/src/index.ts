// api entrypoint

import express from "express";
import cors from "cors";
import { attachAuth } from "./middleware/auth";
import authRoutes from "./routes/auth";
import ledgerRoutes from "./routes/ledger";
import groupRoutes from "./routes/groups";
import rewardRoutes from "./routes/rewards";
import userRoutes from "./routes/users";


const app = express();
app.use(cors());
app.use(express.json());
app.use(attachAuth);
app.use(authRoutes);
app.use(ledgerRoutes);
app.use(groupRoutes);
app.use(rewardRoutes);
app.use(userRoutes)

app.listen(3000, () => console.log("api listening on :3000"));