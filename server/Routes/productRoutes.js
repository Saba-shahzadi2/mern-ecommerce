import express from "express";
import {
  createProduct,
  getProduct,
  updateProduct,
  deleteProduct,
  getSingleProduct,
} from "../Controllers/productController.js";

const router = express.Router();

//Route to create a new product
router.post("/add", createProduct);

//Route to get all product
router.get("/", getProduct);

//Route to update product
router.put("/update/:id", updateProduct);

//Route to delete product
router.delete("/delete/:id", deleteProduct);

// ✅ GET SINGLE PRODUCT (IMPORTANT)
router.get("/:id", getSingleProduct);

export default router;
