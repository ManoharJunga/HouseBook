export const createProjectService =
({
  projectRepository,
  stageRepository
}) => ({

  async createProject(payload) {

    const firstStage =
      await stageRepository.findByName(
        "Site Preparation"
      );

    return projectRepository.create({
      ...payload,

      currentStage:
        firstStage?.stageName ||
        "Site Preparation"
    });

  },

  async getProjects(userId) {

    return projectRepository.findByUser(
      userId
    );

  },

  async moveToNextStage(
    projectId
  ) {

    const project =
      await projectRepository.findById(
        projectId
      );

    if (!project) {
      throw new Error(
        "Project not found"
      );
    }

    const currentStage =
      await stageRepository.findByName(
        project.currentStage
      );

    if (!currentStage) {
      throw new Error(
        "Stage not found"
      );
    }

    project.completedStages.push(
      currentStage.stageName
    );

    project.currentStage =
      currentStage.nextStage;

    return project.save();

  }

});