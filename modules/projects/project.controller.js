import {
  projectService
} from "../../container.js";

export const createProject =
async (req, res) => {

  try {

    const project =
      await projectService
        .createProject(
          req.body
        );

    res.status(201).json({
      success: true,
      data: project
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message:
        error.message
    });

  }

};

export const getProjects =
async (req, res) => {

  try {

    const projects =
      await projectService
        .getProjects(
          req.params.userId
        );

    res.json({
      success: true,
      data: projects
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message:
        error.message
    });

  }

};

export const moveToNextStage =
async (req, res) => {

  try {

    const project =
      await projectService
        .moveToNextStage(
          req.params.id
        );

    res.json({
      success: true,
      data: project
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message:
        error.message
    });

  }

};