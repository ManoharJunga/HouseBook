export const createReviewService =
    ({
        reviewRepository,
        productRepository
    }) => ({

        async createReview(payload) {

            const existingReview =
                await reviewRepository
                    .findUserReview(
                        payload.productId,
                        payload.userId
                    );

            if (existingReview) {
                throw new Error(
                    "Review already exists"
                );
            }

            const review =
                await reviewRepository.create(
                    payload
                );

            // Recalculate Product Rating
            const reviews =
                await reviewRepository
                    .findByProduct(
                        payload.productId
                    );

            const totalRating =
                reviews.reduce(
                    (sum, review) =>
                        sum + review.rating,
                    0
                );

            const averageRating =
                reviews.length
                    ? totalRating /
                    reviews.length
                    : 0;

            await productRepository
                .updateAverageRating(
                    payload.productId,
                    averageRating
                );

            return review;
        },

        async getProductReviews(
            productId
        ) {

            return reviewRepository
                .findByProduct(
                    productId
                );
        }
    });