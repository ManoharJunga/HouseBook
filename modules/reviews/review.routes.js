import express from "express";

import {
  reviewController
}
from "../../container.js";

const router =
  express.Router();

router.post(
  "/",
  reviewController.createReview
);

router.get(
  "/product/:productId",
  reviewController
    .getProductReviews
);

export default router;