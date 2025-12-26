import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import contentRoutes from "./routes/contentRoutes.js";
import brainRoutes from "./routes/brainRoutes.js";

const app=express();

app.use(cors());
app.use(express.json());

app.use("/api/auth",authRoutes); 
app.use("/api/content",contentRoutes);
app.use("/api/brain",brainRoutes);


// For testing..
// app.post("/ping", (_req, res) => {
//     res.send("pong");
// });



export default app;