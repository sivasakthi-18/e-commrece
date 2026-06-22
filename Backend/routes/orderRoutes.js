const express = require("express");
const router = express.Router();
const { placeOrder, getMyOrders, getAllOrders, updateOrderStatus } = require("../controllers/orderController");
const { verifyToken } = require("../middleware/authMiddleware");
const { allowOnly } = require("../middleware/roleMiddleware");

// User routes
router.post("/", verifyToken, placeOrder);
router.get("/my", verifyToken, getMyOrders);

// Admin routes
router.get("/all", verifyToken, allowOnly("admin"), getAllOrders);
router.put("/:id", verifyToken, allowOnly("admin"), updateOrderStatus);

module.exports = router;