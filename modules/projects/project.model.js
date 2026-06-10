import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        projectName: {
            type: String,
            required: true,
            trim: true
        },

        projectType: {
            type: String,
            required: true
        },

        houseType: {
            type: String,
            required: true
        },

        sqft: {
            type: Number,
            required: true
        },

        location: {
            type: String,
            required: true
        },

        currentStage: {
            type: String,
            default: "Site Preparation"
        },

        completedStages: [
            {
                type: String
            }
        ],

        estimatedBudget: {
            type: Number,
            default: 0
        },
        averageRating: {
            type: Number,
            default: 0
        },

        totalReviews: {
            type: Number,
            default: 0
        },
    },
    {
        timestamps: true
    }
);

export default mongoose.model(
    "Project",
    projectSchema
);