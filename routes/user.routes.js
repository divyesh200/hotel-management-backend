const express = require("express");
const controller = require("../controllers/user.controller");
const protect = require("../middlewares/auth.middleware");

const router = express.Router();

router.get("/", controller.getUser);
router.get("/:id", protect, controller.getUserDetail);
router.post("/", controller.createUser);
router.put("/:id", protect, controller.updateUser);
router.delete("/:id", protect, controller.deleteUser);

module.exports = router;
