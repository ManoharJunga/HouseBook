export const createProductService =
({
  productRepository,
  productSpecificationRepository
}) => ({

  async createProduct(
    payload
  ) {

    const {
      specifications,
      ...productData
    } = payload;

    const product =
      await productRepository
        .create(
          productData
        );

    if (
      specifications?.length
    ) {

      await productSpecificationRepository
        .createMany(

          specifications.map(
            (spec) => ({

              productId:
                product._id,

              key: spec.key,

              value: spec.value

            })
          )

        );
    }
    return product;
  },

  async getProduct(id) {

    const product =
      await productRepository
        .findById(id);

    const specifications =
      await productSpecificationRepository
        .getByProduct(id);

    return {
      product,
      specifications
    };

  }

});