import express from "express";
import Content from "../models/content.js";
import authMiddleware from "../middlewares/authmiddleware.js";
const router = express.Router();

router.post("/", authMiddleware, async (req, res) => {
    const { title, link } = req.body;

    await Content.create({
        title,
        link,
        // @ts-ignore
        userId: req.userId,
        tags: []
    })

    return res.json({
        message: "Add Content"
    })
})

router.get("/", authMiddleware, async (req, res) => {
    // Testing..
    // console.log("Hit this get route");
    //@ts-ignore
    const authId = req.userId;

    const content = await Content.find({
        userId: authId
    })
    res.json({
        // message:"This is perfect",
        content
    })
})

router.delete("/:id", authMiddleware, async (req, res) => {
    const { id } = req.params;

    try {
        const result=await Content.deleteOne({
            _id: id,
            //@ts-ignore
            userId: req.userId  //authId
        })

        if(result.deletedCount==0)
        {
            return res.status(404).json({
                message: "Content not found or not yours"
            })
        }

        res.json({
            message: "Deleted"
        })
    }catch(err){
        console.error(err);
        res.status(500).json({ message: "id not match or userid not match" });
    }
})


export default router;