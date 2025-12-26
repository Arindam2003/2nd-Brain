import { nanoid } from "nanoid";
import express, { Router } from "express";
import Brain from "../models/brain.js";
import authMiddleware from "../middlewares/authmiddleware.js";

const router = express.Router();

// POST /api/brain/share
router.post("/share", authMiddleware, async (req, res) => {
    const { brainId, makePublic } = req.body; // user can choose public/private
    console.log(brainId);
    //@ts-ignore
    console.log(req.userId);
    
    try {
        const brain = await Brain.findOne({ 
            _id: brainId, 
            //@ts-ignore
            userId: req.userId });
        if (!brain) return res.status(404).json({ message: "Brain not found" });

        // Set public/private
        brain.isPublic = makePublic;

        // Only generate a shareLink if public
        if (makePublic && !brain.shareLink) {
            brain.shareLink = nanoid(10);
        } else if (!makePublic) {
            //@ts-ignore
            brain.shareLink = undefined; // remove previous link if made private
        }

        await brain.save();

        res.json({
            shareUrl: brain.isPublic
                ? `https://your-app.com/brain/${brain.shareLink}`
                : null,
            isPublic: brain.isPublic,
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
});




// GET /api/brain/:shareLink
router.get("/:shareLink", async (req, res) => {
    const { shareLink } = req.params;

    try {
        const brain = await Brain.findOne({ shareLink, isPublic: true });
        if (!brain) return res.status(404).json({ message: "Not found or private" });

        res.json({ brain });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
});


export default router;