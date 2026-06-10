import express from "express";

import {
    createSubCategory,
    getSubCategories
}
from "./subCategory.controller.js";

const router =
express.Router();

router.post(
    "/",
    createSubCategory
);

router.get(
    "/category/:categoryId",
    getSubCategories
);

export default router;