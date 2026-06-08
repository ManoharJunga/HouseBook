export const createRoleController = ({
  roleService
}) => ({

  async createRole(req, res) {

    try {

      const role =
        await roleService.createRole(
          req.body
        );

      res.status(201).json({
        success: true,
        data: role
      });

    } catch (error) {

      res.status(400).json({
        success: false,
        message: error.message
      });

    }

  },

  async getRoles(req, res) {

    try {

      const roles =
        await roleService.getRoles();

      res.json({
        success: true,
        data: roles
      });

    } catch (error) {

      res.status(500).json({
        success: false,
        message: error.message
      });

    }

  },

  async getRole(req, res) {

    try {

      const role =
        await roleService.getRole(
          req.params.id
        );

      res.json({
        success: true,
        data: role
      });

    } catch (error) {

      res.status(404).json({
        success: false,
        message: error.message
      });

    }

  },

  async updateRole(req, res) {

    try {

      const role =
        await roleService.updateRole(
          req.params.id,
          req.body
        );

      res.json({
        success: true,
        data: role
      });

    } catch (error) {

      res.status(400).json({
        success: false,
        message: error.message
      });

    }

  },

  async deleteRole(req, res) {

    try {

      await roleService.deleteRole(
        req.params.id
      );

      res.json({
        success: true,
        message:
          "Role deleted successfully"
      });

    } catch (error) {

      res.status(404).json({
        success: false,
        message: error.message
      });

    }

  }

});