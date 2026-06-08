import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    slug: {
      type: String,
      required: true,
      unique: true
    },

    brandId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Brand",
      required: true
    },

    categoryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true
    },

    subCategoryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SubCategory",
      required: true
    },

    stageIds: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Stage"
      }
    ],

    description: {
      type: String
    },

    images: [
      {
        type: String
      }
    ],

    videos: [
      {
        type: String
      }
    ],

    calculatorConfig: {
      type: mongoose.Schema.Types.Mixed,
      default: {}
    },

    relatedProducts: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product"
      }
    ],

    averageRating: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true
  }
);

export default mongoose.model(
  "Product",
  productSchema
);