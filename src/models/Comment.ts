import mongoose, { Schema, model, models } from "mongoose";

const CommentSchema = new Schema(
    {
        postId: {
            type: Schema.Types.ObjectId,
            ref: "Post",
            index: true,
        },
        userId: {
            type: Schema.Types.ObjectId,
            ref: "User",
        },
        parentCommentId: {
            type: Schema.Types.ObjectId,
            ref: "Comment",
        },
        content: String,
        likeCount: {
            type: Number,
            default: 0,
        },
    },
    { timestamps: true }
)

const Comment = models.Comment || model("Comment", CommentSchema);

export default Comment;