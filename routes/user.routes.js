const express = require("express");
const controller = require("../controllers/user.controller");
const { protect, restrictTo } = require("../middlewares/auth.middleware");
const { USER_ROLES } = require("../constant");

const router = express.Router();

router.post("/", controller.createUser);
router.get("/", protect, restrictTo(USER_ROLES.ADMIN), controller.getUser);
router.get("/:id", protect, controller.getUserDetail);
router.put("/:id", protect, controller.updateUser);
router.delete("/:id", protect, controller.deleteUser);

module.exports = router;
