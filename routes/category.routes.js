const express = require("express");
const controller = require("../controllers/category.controller");
const { protect, restrictTo } = require("../middlewares/auth.middleware");
const { USER_ROLES } = require("../constant");

const router = express.Router();


router.get("/", protect, restrictTo(USER_ROLES.DEALER, USER_ROLES.ADMIN), controller.getCategory);
router.get("/:id", protect, restrictTo(USER_ROLES.DEALER, USER_ROLES.ADMIN), controller.getCategoryDetail);
router.post("/", protect, restrictTo(USER_ROLES.DEALER, USER_ROLES.ADMIN), controller.createCategory);
router.put("/:id", protect, restrictTo(USER_ROLES.DEALER, USER_ROLES.ADMIN), controller.updateCategory);
router.delete("/:id", protect, restrictTo(USER_ROLES.DEALER, USER_ROLES.ADMIN), controller.deleteCategory);

module.exports = router;
