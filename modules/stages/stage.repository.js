import Stage from "./stage.model.js";

export const createStageRepository =
  () => ({

    getAllStages() {
      return Stage.find()
        .sort({
          stageNumber: 1
        });
    },

    findByName(stageName) {
      return Stage.findOne({
        stageName
      });
    }

  });