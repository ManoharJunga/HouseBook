import { createUserRepository } from "./modules/users/user.repository.js";
import { createOTPRepository } from "./modules/otp/otp.repository.js";
import { createAuthService } from "./modules/auth/auth.service.js";
import { generateOTP } from "./common/utils/generateOTP.js";

import { createProjectRepository } from "./modules/projects/project.repository.js";
import { createStageRepository } from "./modules/stages/stage.repository.js";
import { createProjectService } from "./modules/projects/project.service.js";

import { createProductRepository } from "./modules/products/product.repository.js";
import { createProductSpecificationRepository } from "./modules/productSpecifications/productSpecification.repository.js";
import { createProductService } from "./modules/products/product.service.js";

import { createRoleRepository } from "./modules/roles/role.repository.js";
import { createRoleService } from "./modules/roles/role.service.js";
import { createRoleController } from "./modules/roles/role.controller.js";

const userRepository = createUserRepository();
const otpRepository = createOTPRepository();

const projectRepository = createProjectRepository();
const stageRepository = createStageRepository();

const productRepository = createProductRepository();
const productSpecificationRepository = createProductSpecificationRepository();

const roleRepository = createRoleRepository();
const roleService = createRoleService({ roleRepository });

export const authService = createAuthService({ userRepository, otpRepository, otpGenerator: generateOTP });
export const projectService = createProjectService({ projectRepository, stageRepository });
export const productService = createProductService({ productRepository, productSpecificationRepository });
export const roleController = createRoleController({ roleService });