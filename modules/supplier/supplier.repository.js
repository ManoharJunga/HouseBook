import Supplier from "./supplier.model.js";

export const createSupplierRepository = () => ({

  create(data) {
    return Supplier.create(data);
  },

  findAll() {
    return Supplier.find();
  },

  findById(id) {
    return Supplier.findById(id);
  },

  findByGST(gstNumber) {
    return Supplier.findOne({
      gstNumber
    });
  },

  update(id, data) {
    return Supplier.findByIdAndUpdate(
      id,
      data,
      {
        new: true
      }
    );
  },

  verifySupplier(id) {
    return Supplier.findByIdAndUpdate(
      id,
      {
        verified: true
      },
      {
        new: true
      }
    );
  },

  incrementProductCount(id) {
    return Supplier.findByIdAndUpdate(
      id,
      {
        $inc: {
          totalProducts: 1
        }
      }
    );
  },

  updateRating(
    supplierId,
    rating,
    totalReviews
  ) {

    return Supplier.findByIdAndUpdate(
      supplierId,
      {
        rating,
        totalReviews
      },
      {
        new: true
      }
    );

  },

  delete(id) {
    return Supplier.findByIdAndDelete(
      id
    );
  }

});