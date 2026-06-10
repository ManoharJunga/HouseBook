import mongoose from "mongoose";

const supplierSchema = new mongoose.Schema(
{
    companyName:{
        type:String,
        required:true,
        trim:true
    },

    gstNumber:{
        type:String,
        required:true,
        unique:true
    },

    phoneNumber:{
        type:String,
        required:true
    },

    email:String,

    address:String,

    city:String,

    state:String,

    latitude:Number,

    longitude:Number,

    verified:{
        type:Boolean,
        default:false
    },

    rating:{
        type:Number,
        default:0
    },

    totalProducts:{
        type:Number,
        default:0
    },

    totalReviews:{
        type:Number,
        default:0
    }
},
{
    timestamps:true
});

export default mongoose.model(
    "Supplier",
    supplierSchema
);