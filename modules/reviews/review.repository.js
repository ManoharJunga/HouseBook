import Review from "./review.model.js";

export const createReviewRepository =
() => ({

  create(data) {
    return Review.create(data);
  },

  findByProduct(productId) {

    return Review.find({
      productId
    })
    .populate("userId");

  },

  findByUser(userId) {

    return Review.find({
      userId
    });

  },

  findUserReview(
    productId,
    userId
  ) {

    return Review.findOne({
      productId,
      userId
    });

  },

  update(id,data) {

    return Review.findByIdAndUpdate(
      id,
      data,
      { new:true }
    );

  }

});