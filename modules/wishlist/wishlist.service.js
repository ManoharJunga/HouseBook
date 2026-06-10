export const
createWishlistService =
({
  wishlistRepository
}) => ({

  async getWishlist(
    userId
  ) {

    return wishlistRepository
      .findByUser(
        userId
      );

  },

  async addToWishlist(
    userId,
    productId
  ) {

    return wishlistRepository
      .addProduct(
        userId,
        productId
      );

  },

  async removeFromWishlist(
    userId,
    productId
  ) {

    return wishlistRepository
      .removeProduct(
        userId,
        productId
      );

  }

});