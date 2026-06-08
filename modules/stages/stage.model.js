import mongoose from "mongoose";

const stageSchema = new mongoose.Schema(
  {
    stageNumber: {
      type: Number,
      required: true,
      unique: true
    },

    stageName: {
      type: String,
      required: true
    },

    description: {
      type: String
    },

    nextStage: {
      type: String
    }
  },
  {
    timestamps: true
  }
);

export default mongoose.model(
  "Stage",
  stageSchema
);