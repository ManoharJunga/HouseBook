import Product from "./product.model.js";

export const createProductRepository =
  () => ({

    create(data) {
      return Product.create(data);
    },

    findById(id) {
      return Product.findById(id)
        .populate("brandId")
        .populate("categoryId")
        .populate("subCategoryId")
        .populate("stageIds");
    },
    findAll() {
      return Product.find();
    },
    update(id, data) {
      return Product.findByIdAndUpdate(
        id,
        data,
        {
          new: true
        }
      );
    },

    delete(id) {
      return Product.findByIdAndDelete(
        id
      );
    }
});