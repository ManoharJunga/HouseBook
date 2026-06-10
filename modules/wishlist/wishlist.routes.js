import express from "express";

import {
  wishlistController
}
from "../../container.js";

const router =
  express.Router();

router.get(
  "/:userId",
  wishlistController
    .getWishlist
);

router.post(
  "/add",
  wishlistController
    .addToWishlist
);

router.post(
  "/remove",
  wishlistController
    .removeFromWishlist
);

export default router;