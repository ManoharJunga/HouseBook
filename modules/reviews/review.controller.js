export const createReviewController =
({
  reviewService
}) => ({

  async createReview(
    req,
    res
  ) {

    try{

      const review =
        await reviewService
          .createReview(
            req.body
          );

      res.status(201).json({
        success:true,
        data:review
      });

    }
    catch(error){

      res.status(400).json({
        success:false,
        message:error.message
      });

    }

  },

  async getProductReviews(
    req,
    res
  ) {

    const reviews =
      await reviewService
        .getProductReviews(
          req.params.productId
        );

    res.json({
      success:true,
      data:reviews
    });

  }

});