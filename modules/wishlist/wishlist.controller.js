export const
createWishlistController =
({
  wishlistService
}) => ({

  async getWishlist(
    req,
    res
  ) {

    const wishlist =
      await wishlistService
        .getWishlist(
          req.params.userId
        );

    res.json({
      success:true,
      data:wishlist
    });

  },

  async addToWishlist(
    req,
    res
  ) {

    const wishlist =
      await wishlistService
        .addToWishlist(

          req.body.userId,

          req.body.productId

        );

    res.json({
      success:true,
      data:wishlist
    });

  },

  async removeFromWishlist(
    req,
    res
  ) {

    const wishlist =
      await wishlistService
        .removeFromWishlist(

          req.body.userId,

          req.body.productId

        );

    res.json({
      success:true,
      data:wishlist
    });

  }

});