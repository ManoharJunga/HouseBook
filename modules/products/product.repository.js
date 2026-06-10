import Product from "./product.model.js";

export const createProductRepository =
    () => ({

        create(data) {
            return Product.create(data);
        },

        findById(id) {
            return Product.findById(id)
                .populate("supplierId")
                .populate("categoryId")
                .populate("subCategoryId")
                .populate("stageIds");
        },

        findAll() {

            return Product.find({
                verificationStatus: "approved",
                isActive: true
            })
                .populate("supplierId")
                .populate("categoryId")
                .populate("subCategoryId");

        },

        update(id, data) {
            return Product.findByIdAndUpdate(
                id,
                data,
                { new: true }
            );
        },

        updateAverageRating(
            productId,
            averageRating,
            totalReviews
        ) {

            return Product.findByIdAndUpdate(

                productId,

                {
                    averageRating,
                    totalReviews
                },

                {
                    new: true
                }

            );

        },
        incrementViewCount(
            productId
        ) {
            return Product.findByIdAndUpdate(
                productId,
                {
                    $inc: {
                        viewCount: 1
                    }
                }
            );
        },

        delete(id) {
            return Product.findByIdAndDelete(id);
        },

        findPendingProducts() {

            return Product.find({
                verificationStatus: "pending"
            });

        },
        approveProduct(
            productId,
            adminId
        ) {

            return Product.findByIdAndUpdate(

                productId,

                {
                    verificationStatus: "approved",
                    verifiedBy: adminId,
                    verifiedAt: new Date()
                },

                {
                    new: true
                }

            );

        },
        rejectProduct(
            productId,
            reason
        ) {

            return Product.findByIdAndUpdate(

                productId,

                {
                    verificationStatus: "rejected",
                    rejectionReason: reason
                },

                {
                    new: true
                }

            );

        },

    });