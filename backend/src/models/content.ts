import mongoose from "mongoose";

const contentSchema = new mongoose.Schema({
    title: String,
    link: String,
    tags: [{ type: mongoose.Schema.Types.ObjectId, ref: "Tag" }],
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    }
});

const Content=mongoose.model("Content", contentSchema);

export default Content;
