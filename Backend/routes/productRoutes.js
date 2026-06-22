const express = require("express");
const router = express.Router();
const { createProduct, getAllProducts, getProductById, updateProduct, deleteProduct } = require("../controllers/productController");
const { verifyToken } = require("../middleware/authMiddleware");
const { allowOnly } = require("../middleware/roleMiddleware");

// Public
router.get("/", getAllProducts);
router.get("/:id", getProductById);

// Admin only
router.post("/", verifyToken, allowOnly("admin"), createProduct);
router.put("/:id", verifyToken, allowOnly("admin"), updateProduct);
router.delete("/:id", verifyToken, allowOnly("admin"), deleteProduct);

module.exports = router;