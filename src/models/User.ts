import mongoose, { model, models, Schema } from "mongoose";

const UserSchema = new Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        index: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    name: String,

    bio: String,

    avatar: String,

    role: {
        type: String,
        enum: ["admin","author","reader"],
        default: "reader",
    },
    followersCount: {
        type: Number,
        default: 0,
    },
    followingCount: {
        type: Number,
        default: 0,
    },
    isVerified: {
        type: Boolean,
        default: false,
    },
},{
    timestamps: true
})

const User = models.User || model("User",UserSchema);

export default User;