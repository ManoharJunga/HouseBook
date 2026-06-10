import SubCategory from "./subCategory.model.js";

export const createSubCategoryRepository =
() => ({

    create(data){

        return SubCategory.create(
            data
        );

    },

    findAll(){

        return SubCategory.find()
            .populate(
                "categoryId"
            );

    },

    findByCategory(
        categoryId
    ){

        return SubCategory.find({
            categoryId,
            isActive:true
        });

    },

    findById(id){

        return SubCategory.findById(
            id
        );

    }

});