import express from "express";

import {
  createSupplier,
  getSuppliers,
  getSupplier,
  updateSupplier,
  verifySupplier,
  deleteSupplier
} from "./supplier.controller.js";

const router =
  express.Router();

router.post(
  "/",
  createSupplier
);

router.get(
  "/",
  getSuppliers
);

router.get(
  "/:id",
  getSupplier
);

router.put(
  "/:id",
  updateSupplier
);

router.patch(
  "/:id/verify",
  verifySupplier
);

router.delete(
  "/:id",
  deleteSupplier
);

export default router;