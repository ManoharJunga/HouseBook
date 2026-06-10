import mongoose from "mongoose";

const calculatorSchema =
new mongoose.Schema({

    categoryId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Category",
        required:true,
        unique:true
    },

    formula:{
        type:String,
        required:true
    },

    inputFields:[
        {
            key:String,
            label:String,
            unit:String,
            required:Boolean
        }
    ]

},
{
    timestamps:true
});

export default mongoose.model(
    "Calculator",
    calculatorSchema
);