export const createRoleService = ({
  roleRepository
}) => ({

  async createRole(payload) {

    const existingRole =
      await roleRepository.findByName(
        payload.name
      );

    if (existingRole) {
      throw new Error(
        "Role already exists"
      );
    }

    return roleRepository.create(
      payload
    );
  },

  async getRoles() {
    return roleRepository.findAll();
  },

  async getRole(id) {

    const role =
      await roleRepository.findById(id);

    if (!role) {
      throw new Error(
        "Role not found"
      );
    }

    return role;
  },

  async updateRole(
    id,
    payload
  ) {

    const role =
      await roleRepository.update(
        id,
        payload
      );

    if (!role) {
      throw new Error(
        "Role not found"
      );
    }

    return role;
  },

  async deleteRole(id) {

    const role =
      await roleRepository.delete(id);

    if (!role) {
      throw new Error(
        "Role not found"
      );
    }

    return role;
  }

});