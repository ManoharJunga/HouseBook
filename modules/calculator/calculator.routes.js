import express from "express";

import {
    calculatorController
}
from "../../container.js";

const router =
express.Router();

router.post(
    "/",
    calculatorController
        .createCalculator
);

router.get(
    "/category/:categoryId",
    calculatorController
        .getCalculator
);

export default router;