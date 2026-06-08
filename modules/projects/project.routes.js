import express from "express";

import {
  createProject,
  getProjects,
  moveToNextStage
} from "./project.controller.js";

const router =
  express.Router();

router.post(
  "/",
  createProject
);

router.get(
  "/user/:userId",
  getProjects
);

router.patch(
  "/:id/next-stage",
  moveToNextStage
);

export default router;