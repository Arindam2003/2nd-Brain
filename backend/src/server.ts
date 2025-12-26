import dotenv from "dotenv";
import app from "./app.js";
import mongoose from "mongoose";

dotenv.config();

mongoose.connect(process.env.MONGO_URI!)
    .then(() => {
        console.log("MongoDB connected");
        app.listen(3000, () => {
            console.log(`Server running on port 3000`);
        });
    })
    .catch(()=>console.log("FAiled to connect with server"))
