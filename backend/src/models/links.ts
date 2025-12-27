import mongoose from "mongoose";

const linkSchema = new mongoose.Schema({
    hash: String,
    userId: { type: mongoose.Types.ObjectId, ref: "User", required: true, unique:true },
});

const Links = mongoose.model("Links", linkSchema);
export default Links;
