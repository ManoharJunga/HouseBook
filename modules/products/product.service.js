export const createProductService =
    ({
        productRepository,
        productSpecificationRepository,
        supplierRepository
    }) => ({

        async createProduct(
            payload
        ) {

            const {
                specifications,
                ...productData
            } = payload;

            const product =
                await productRepository.create(
                    productData
                );

            await supplierRepository.incrementProductCount(
                product.supplierId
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

        },
        async approveProduct(
            productId,
            adminId
        ) {

            return productRepository.approveProduct(
                productId,
                adminId
            );

        },
        async rejectProduct(
            productId,
            reason
        ) {

            return productRepository.rejectProduct(
                productId,
                reason
            );

        },
        async getPendingProducts() {

            return productRepository
                .findPendingProducts();

        },
    });