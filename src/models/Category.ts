import mongoose, { model, models, Schema } from "mongoose";

const CategorySchema = new Schema({
    name: {
        type: String,
        required: true,
    },
    slug: {
        type: String,
        unique: true,
        index: true,
    },
    description: String,
    postCount: {
        type: Number,
        default: 0,
    },
},{
    timestamps: true
})

const Category = models.Category || model("Category", CategorySchema);

export default Category;