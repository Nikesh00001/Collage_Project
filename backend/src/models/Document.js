import mongoose from "mongoose";

const documentSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },

        content: {
            type: String,
            required: true,
        },

        source: {
            type: String,
            required: true,
            trim: true,
        },

        url: {
            type: String,
            trim: true,
        },

        category: {
            type: String,
            enum: [
                "admission",
                "courses",
                "fees",
                "examination",
                "hostel",
                "scholarship",
                "campus",
                "general",
            ],
            default: "general",
        },
    },
    {
        timestamps: true,
    }
);

const Document = mongoose.model("Document", documentSchema);

export default Document;