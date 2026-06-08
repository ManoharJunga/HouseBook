import ProductSpecification
from "./productSpecification.model.js";

export const
createProductSpecificationRepository =
() => ({

  createMany(data) {

    return ProductSpecification
      .insertMany(data);

  },

  getByProduct(productId) {

    return ProductSpecification
      .find({
        productId
      });

  },

  deleteByProduct(productId) {

    return ProductSpecification
      .deleteMany({
        productId
      });

  }

});