import {
  supplierService
} from "../../container.js";

export const createSupplier =
async (req, res) => {

  try {

    const supplier =
      await supplierService
        .createSupplier(
          req.body
        );

    res.status(201).json({
      success: true,
      data: supplier
    });

  }
  catch (error) {

    res.status(400).json({
      success: false,
      message: error.message
    });

  }

};

export const getSuppliers =
async (req, res) => {

  try {

    const suppliers =
      await supplierService
        .getSuppliers();

    res.json({
      success: true,
      data: suppliers
    });

  }
  catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

export const getSupplier =
async (req, res) => {

  try {

    const supplier =
      await supplierService
        .getSupplier(
          req.params.id
        );

    res.json({
      success: true,
      data: supplier
    });

  }
  catch (error) {

    res.status(404).json({
      success: false,
      message: error.message
    });

  }

};

export const updateSupplier =
async (req, res) => {

  try {

    const supplier =
      await supplierService
        .updateSupplier(
          req.params.id,
          req.body
        );

    res.json({
      success: true,
      data: supplier
    });

  }
  catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

export const verifySupplier =
async (req, res) => {

  try {

    const supplier =
      await supplierService
        .verifySupplier(
          req.params.id
        );

    res.json({
      success: true,
      data: supplier
    });

  }
  catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

export const deleteSupplier =
async (req, res) => {

  try {

    await supplierService
      .deleteSupplier(
        req.params.id
      );

    res.json({
      success: true,
      message:
        "Supplier deleted successfully"
    });

  }
  catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};