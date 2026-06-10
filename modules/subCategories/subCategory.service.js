export const createSubCategoryService =
({
    subCategoryRepository
}) => ({

    async createSubCategory(
        payload
    ){

        return subCategoryRepository
            .create(
                payload
            );

    },

    async getByCategory(
        categoryId
    ){

        return subCategoryRepository
            .findByCategory(
                categoryId
            );

    }

});