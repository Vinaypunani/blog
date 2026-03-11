import mongoose, { Schema, model, models } from "mongoose";

const TagSchema = new Schema(
    {
        name: String,
        slug: {
            type: String,
            unique: true,
        },
        postCount: {
            type: Number,
            default: 0,
        },
    },
    { timestamps: true }
)

const Tag = models.Tag || model("Tag", TagSchema);

export default Tag;