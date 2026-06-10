export const createCategoryService =
({
    categoryRepository
}) => ({

    async createCategory(
        payload
    ){

        const existing =
            await categoryRepository
                .findByName(
                    payload.name
                );

        if(existing){

            throw new Error(
                "Category already exists"
            );

        }

        return categoryRepository
            .create(
                payload
            );

    },

    async getCategories(){

        return categoryRepository
            .findAll();

    }

});