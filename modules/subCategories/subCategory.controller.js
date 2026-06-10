import {
    subCategoryService
}
from "../../container.js";

export const createSubCategory =
async (req,res)=>{

    try{

        const subCategory =
            await subCategoryService
                .createSubCategory(
                    req.body
                );

        res.status(201).json({
            success:true,
            data:subCategory
        });

    }
    catch(error){

        res.status(400).json({
            success:false,
            message:error.message
        });

    }

};

export const getSubCategories =
async (req,res)=>{

    const subCategories =
        await subCategoryService
            .getByCategory(
                req.params.categoryId
            );

    res.json({
        success:true,
        data:subCategories
    });

};