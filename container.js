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

import { createReviewRepository } from "./modules/reviews/review.repository.js";
import { createReviewService } from "./modules/reviews/review.service.js"
import { createReviewController } from "./modules/reviews/review.controller.js";

import { createWishlistRepository } from "./modules/wishlist/wishlist.repository.js";
import { createWishlistService } from "./modules/wishlist/wishlist.service.js";
import { createWishlistController } from "./modules/wishlist/wishlist.controller.js";

import { createCalculatorRepository } from "./modules/calculator/calculator.repository.js";
import { createCalculatorService } from "./modules/calculator/calculator.service.js";
import { createCalculatorController } from "./modules/calculator/calculator.controller.js";

import { createSupplierRepository } from "./modules/supplier/supplier.repository.js";
import { createSupplierService } from "./modules/supplier/supplier.service.js";

import {createCategoryRepository} from "./modules/categories/category.repository.js";
import {createCategoryService} from "./modules/categories/category.service.js";

import {createSubCategoryRepository} from "./modules/subCategories/subCategory.repository.js"
import {createSubCategoryService} from "./modules/subCategories/subCategory.service.js";

const userRepository = createUserRepository();
const otpRepository = createOTPRepository();

const projectRepository = createProjectRepository();
const stageRepository = createStageRepository();

const productRepository = createProductRepository();
const productSpecificationRepository = createProductSpecificationRepository();

const roleRepository = createRoleRepository();
const roleService = createRoleService({ roleRepository });

const reviewRepository = createReviewRepository();
const reviewService = createReviewService({ reviewRepository, productRepository });

const wishlistRepository = createWishlistRepository();
const wishlistService = createWishlistService({ wishlistRepository });

const calculatorRepository = createCalculatorRepository();
const calculatorService = createCalculatorService({ calculatorRepository });

const supplierRepository = createSupplierRepository();
const categoryRepository = createCategoryRepository();
const subCategoryRepository = createSubCategoryRepository();

export const supplierService = createSupplierService({ supplierRepository });
export const authService = createAuthService({ userRepository, otpRepository, otpGenerator: generateOTP });
export const projectService = createProjectService({ projectRepository, stageRepository });
export const productService = createProductService({ productRepository, productSpecificationRepository, supplierRepository });
export const roleController = createRoleController({ roleService });
export const reviewController = createReviewController({ reviewService });
export const wishlistController = createWishlistController({ wishlistService });
export const calculatorController = createCalculatorController({ calculatorService });
export const subCategoryService = createSubCategoryService({ subCategoryRepository });
export const categoryService = createCategoryService({ categoryRepository });