import Calculator from "./calculator.model.js";

export const createCalculatorRepository =
() => ({

    create(data){
        return Calculator.create(data);
    },

    findByCategory(categoryId){

        return Calculator.findOne({
            categoryId
        });

    },

    update(id,data){

        return Calculator.findByIdAndUpdate(
            id,
            data,
            {new:true}
        );

    },

    delete(id){

        return Calculator.findByIdAndDelete(
            id
        );

    }

});