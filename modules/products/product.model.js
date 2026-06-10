import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
{
    supplierId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Supplier",
        required:true
    },

    name:{
        type:String,
        required:true,
        trim:true
    },

    slug:{
        type:String,
        required:true,
        unique:true
    },

    categoryId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Category",
        required:true
    },

    subCategoryId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"SubCategory"
    },

    stageIds:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"Stage"
        }
    ],

    description:String,

    images:[String],

    videos:[String],

    averageRating:{
        type:Number,
        default:0
    },

    totalReviews:{
        type:Number,
        default:0
    },

    viewCount:{
        type:Number,
        default:0
    },

    keywords:[String],

    isActive:{
        type:Boolean,
        default:true
    },

    verificationStatus:{
        type:String,
        enum:[
            "pending",
            "approved",
            "rejected"
        ],
        default:"pending"
    },

    verifiedBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },

    verifiedAt:Date,

    rejectionReason:String

},
{
    timestamps:true
});

export default mongoose.model(
    "Product",
    productSchema
);