import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

import authRoutes from "./modules/auth/auth.routes.js";
import projectRoutes from "./modules/projects/project.routes.js";
import productRoutes from "./modules/products/product.routes.js";
import roleRoutes from "./modules/roles/role.routes.js";
import supplierRoutes from "./modules/supplier/supplier.routes.js";
import categoryRoutes from "./modules/categories/category.routes.js"
import subCategoryRoutes from "./modules/subCategories/subCategory.routes.js";

dotenv.config();

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Server Running Successfully 🚀",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/products", productRoutes);
app.use("/api/roles", roleRoutes);
app.use("/api/suppliers", supplierRoutes);
app.use( "/api/categories", categoryRoutes);
app.use( "/api/subcategories",subCategoryRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});