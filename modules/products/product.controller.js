import {
  productService
}
from "../../container.js";

export const createProduct =
async (req,res)=>{

  try{

    const product =
      await productService
        .createProduct(
          req.body
        );

    res.status(201).json({
      success:true,
      data:product
    });

  }
  catch(error){

    res.status(500).json({
      success:false,
      message:error.message
    });

  }

};