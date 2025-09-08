const express = require("express");
const roomController = require("../controllers/room.controller");

const router = express.Router();

router.get("/", roomController.getRoom);
router.get("/:id", roomController.getRoomDetail);
router.post("/", roomController.createRoom);
router.put("/:id", roomController.updateRoom);
router.delete("/:id", roomController.deleteRoom);

module.exports = router;
