import {
    categoryService
}
from "../../container.js";

export const createCategory =
async (req,res)=>{

    try{

        const category =
            await categoryService
                .createCategory(
                    req.body
                );

        res.status(201).json({
            success:true,
            data:category
        });

    }
    catch(error){

        res.status(400).json({
            success:false,
            message:error.message
        });

    }

};

export const getCategories =
async (req,res)=>{

    const categories =
        await categoryService
            .getCategories();

    res.json({
        success:true,
        data:categories
    });

};