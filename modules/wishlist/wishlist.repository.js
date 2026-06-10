import Wishlist
from "./wishlist.model.js";

export const
createWishlistRepository =
() => ({

  findByUser(userId) {

    return Wishlist.findOne({
      userId
    })
    .populate("productIds");

  },

  create(data) {

    return Wishlist.create(
      data
    );

  },

  addProduct(
    userId,
    productId
  ) {

    return Wishlist.findOneAndUpdate(

      { userId },

      {
        $addToSet:{
          productIds:productId
        }
      },

      {
        upsert:true,
        new:true
      }

    );

  },

  removeProduct(
    userId,
    productId
  ) {

    return Wishlist.findOneAndUpdate(

      { userId },

      {
        $pull:{
          productIds:productId
        }
      },

      {
        new:true
      }

    );

  }

});