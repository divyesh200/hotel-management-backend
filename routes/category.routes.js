const express = require("express");
const {
    createCategory,
    getCategories,
    updateCategory,
    deleteCategory,
} = require("../controllers/category.controller");
const { protect } = require("../middlewares/auth.middleware");

const router = express.Router();

// Only logged-in users (owners/admins) can create categories
router.post("/", protect, createCategory);
router.get("/", getCategories);
router.put("/:id", protect, updateCategory);
router.delete("/:id", protect, deleteCategory);

module.exports = router;
