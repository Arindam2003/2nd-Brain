import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/user.js";

const router = express.Router();

router.post("/signup", async (req: any, res: any) => {
    const { username, password } = req.body;

    try {
        const hashPass = await bcrypt.hash(password, 10);

        const user = await User.create({
            username,
            password: hashPass
        });

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET!
        );

        res.status(201).json({
            message: "User created successfully",
            user,
            token
        });

    } catch (err: unknown) {
        if (err instanceof Error) {
            console.error(err.message);
            res.status(500).json({
                message: err.message
            });
        } else {
            res.status(500).json({
                message: "Something went wrong"
            });
        }
    }
});

router.post("/login", async (req: any, res: any) => {
    const { username, password } = req.body;
    const user = await User.findOne({ username });

    try {
        if (!user || !user.password) {
            return res.status(400).json({
                message: "User not found"
            })
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: "Wrong password" });

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET!
        );

        res.json({
            message: "Login Successfully",
            token
        });
    } catch (err: unknown) {
        if (err instanceof Error) {
            console.error(err.message);
            res.status(500).json({
                message: err.message
            });
        } else {
            res.status(500).json({
                message: "Something wrong Input"
            });
        }
    }

});


export default router;