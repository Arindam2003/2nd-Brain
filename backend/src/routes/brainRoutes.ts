import { nanoid } from "nanoid";
import express from "express";
import authMiddleware from "../middlewares/authmiddleware.js";
import Links from "../models/links.js";
import Content from "../models/content.js";
import User from "../models/user.js";

const router = express.Router();

// POST /api/brain/share
router.post("/share", authMiddleware, async (req, res) => {
    try {
        const { share } = req.body;

        if (share) {
            const existing = await Links.findOne({ 
                //@ts-ignore
                userId: req.userId });

            if (existing) {
                return res.json({ hash: existing.hash });
            }

            const hash = nanoid(10);
            await Links.create({ 
                //@ts-ignore
                userId: req.userId, hash });

            return res.json({ hash });
        } else {
            await Links.deleteOne({ 
                //@ts-ignore
                userId: req.userId });
            return res.json({ message: "Updated Shareable Link" });
        }
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Server error" });
    }
});




// GET /api/brain/:shareLink
router.get("/:shareLink", async (req, res) => {
    const hash = req.params.shareLink;

    try {
        const link = await Links.findOne({ hash });
        if (!link) {
            return res.status(404).json({ message: "Not found or private" });
        }

        const content = await Content.find({ userId: link.userId });

        const user = await User.findById(link.userId).select("username");
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.json({
            username: user.username,
            content,
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
});



export default router;