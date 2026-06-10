export const createCalculatorController =
({
    calculatorService
}) => ({

    async createCalculator(
        req,
        res
    ){

        try{

            const calculator =
                await calculatorService
                    .createCalculator(
                        req.body
                    );

            res.status(201).json({
                success:true,
                data:calculator
            });

        }
        catch(error){

            res.status(500).json({
                success:false,
                message:error.message
            });

        }

    },

    async getCalculator(
        req,
        res
    ){

        try{

            const calculator =
                await calculatorService
                    .getCalculator(
                        req.params.categoryId
                    );

            res.json({
                success:true,
                data:calculator
            });

        }
        catch(error){

            res.status(500).json({
                success:false,
                message:error.message
            });

        }

    }

});