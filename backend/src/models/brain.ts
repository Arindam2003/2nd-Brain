import mongoose from "mongoose";

const brainSchema = new mongoose.Schema({
    title: String,
    content: { type: mongoose.Types.ObjectId, ref: "Content", required: true },
    userId: { type: mongoose.Types.ObjectId, ref: "User", required: true },
    shareLink: { type: String, unique: true, sparse: true },
    isPublic: { type: Boolean, default: false }, // new field
});

const Brain = mongoose.model("Brain", brainSchema);
export default Brain;
