import Category from "./category.model.js";

export const createCategoryRepository =
() => ({

    create(data){
        return Category.create(data);
    },

    findAll(){

        return Category.find({
            isActive:true
        });

    },

    findById(id){

        return Category.findById(id);

    },

    findByName(name){

        return Category.findOne({
            name
        });

    },

    update(id,data){

        return Category.findByIdAndUpdate(
            id,
            data,
            {
                new:true
            }
        );

    },

    delete(id){

        return Category.findByIdAndDelete(
            id
        );

    }

});