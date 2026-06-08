import Role from "./role.model.js";

export const createRoleRepository = () => ({

  create(data) { return Role.create(data); },

  findAll() { return Role.find(); },

  findById(id) { return Role.findById(id); },

  findByName(name) { return Role.findOne({ name }); },

  update(id, data) {
    return Role.findByIdAndUpdate(
      id,
      data,
      { new: true }
    );
  },

  delete(id) {
    return Role.findByIdAndDelete(id);
  }

});