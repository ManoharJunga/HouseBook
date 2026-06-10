export const createSupplierService = ({
  supplierRepository
}) => ({

  async createSupplier(payload) {

    const existingSupplier =
      await supplierRepository.findByGST(
        payload.gstNumber
      );

    if (existingSupplier) {
      throw new Error(
        "Supplier already exists"
      );
    }

    return supplierRepository.create(
      payload
    );

  },

  async getSuppliers() {

    return supplierRepository.findAll();

  },

  async getSupplier(id) {

    const supplier =
      await supplierRepository.findById(
        id
      );

    if (!supplier) {
      throw new Error(
        "Supplier not found"
      );
    }

    return supplier;

  },

  async updateSupplier(
    id,
    payload
  ) {

    return supplierRepository.update(
      id,
      payload
    );

  },

  async verifySupplier(id) {

    return supplierRepository
      .verifySupplier(id);

  },

  async deleteSupplier(id) {

    return supplierRepository
      .delete(id);

  }

});