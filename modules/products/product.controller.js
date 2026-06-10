import { productService } from "../../container.js";

export const createProduct = async (
  req,
  res
) => {

  try {

    const product =
      await productService
        .createProduct(
          req.body
        );

    res.status(201).json({
      success: true,
      data: product
    });

  }
  catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

export const getPendingProducts =
async (req, res) => {

  try {

    const products =
      await productService
        .getPendingProducts();

    res.json({
      success: true,
      data: products
    });

  }
  catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

export const approveProduct =
async (req, res) => {

  try {

    const product =
      await productService
        .approveProduct(
          req.params.id,
          req.user?._id
        );

    res.json({
      success: true,
      data: product
    });

  }
  catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

export const rejectProduct =
async (req, res) => {

  try {

    const product =
      await productService
        .rejectProduct(
          req.params.id,
          req.body.reason
        );

    res.json({
      success: true,
      data: product
    });

  }
  catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};