import Project from "./project.model.js";

export const createProjectRepository =
  () => ({

    create(data) {
      return Project.create(data);
    },

    findById(id) {
      return Project.findById(id);
    },

    findByUser(userId) {
      return Project.find({
        userId
      });
    },

    update(id, data) {
      return Project.findByIdAndUpdate(
        id,
        data,
        {
          new: true
        }
      );
    },

    delete(id) {
      return Project.findByIdAndDelete(
        id
      );
    }

  });