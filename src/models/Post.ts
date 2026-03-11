import mongoose, { model, models, Schema } from "mongoose";
import { slugify } from "@/lib/slugify";

const PostSchema = new Schema(
    {
        title: {
            type: String,
            required: true,
        },
        slug: {
            type: String,
            unique: true,
            index: true,
        },
        excerpt: String,
        content: {
            type: String,
            required: true,
        },
        coverImage: String,

        authorId: {
            type: Schema.Types.ObjectId,
            ref: "User",
            index: true,
        },
        categoryId: {
            type: Schema.Types.ObjectId,
            ref: "Category",
            index: true,
        },
        tags: [
            {
                type: String,
            },
        ],
        status: {
            type: String,
            enum: ["draft", "published"],
            default: "draft",
            index: true,
        },
        readingTime: Number,
        viewCount: {
            type: Number,
            default: 0,
        },
        likeCount: {
            type: Number,
            default: 0,
        },
        commentCount: {
            type: Number,
            default: 0,
        },

        seoTitle: String,
        seoDescription: String,

        publishedAt: {
            type: Date,
            index: true,
        },
    },
    { timestamps: true }
)

PostSchema.pre("save", function(next){
    if(!this.slug){
        this.slug = slugify(this.title);
    }
    next()
})

PostSchema.index({status:1, publishedAt: -1})
PostSchema.index({categoryId: 1 ,publishedAt: -1})
PostSchema.index({tags: 1})

const Post = models.Post || model("Post", PostSchema);

export default Post;