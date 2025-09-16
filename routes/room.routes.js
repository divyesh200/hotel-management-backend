const express = require("express");
const roomController = require("../controllers/room.controller");
const { protect, restrictTo } = require("../middlewares/auth.middleware");
const { USER_ROLES } = require("../constant");

const router = express.Router();

router.get("/", roomController.getRoom);
router.get("/:id", roomController.getRoomDetail);
router.post("/", protect, restrictTo(USER_ROLES.DEALER, USER_ROLES.ADMIN), roomController.createRoom);
router.put("/:id", protect, restrictTo(USER_ROLES.DEALER, USER_ROLES.ADMIN), roomController.updateRoom);
router.delete("/:id", protect, restrictTo(USER_ROLES.DEALER, USER_ROLES.ADMIN), roomController.deleteRoom);

module.exports = router;
