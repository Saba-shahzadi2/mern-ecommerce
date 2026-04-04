import express from "express";
import {
  addToCart,
  removeFromCart,
  updateQuantity,
  getCartByUser,
} from "../controllers/cartController.js";

const router = express.Router();

router.post("/add", addToCart); // Add item
router.delete("/remove", removeFromCart); // Remove item
router.put("/update", updateQuantity); // Update quantity
router.get("/:userId", getCartByUser); // Get cart by user

export default router;
