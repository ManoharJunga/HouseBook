export const createCalculatorService =
({
    calculatorRepository
}) => ({

    async createCalculator(payload){

        return calculatorRepository
            .create(payload);

    },

    async getCalculator(
        categoryId
    ){

        return calculatorRepository
            .findByCategory(
                categoryId
            );

    }

});