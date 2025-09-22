const express = require("express");
const controller = require("../controllers/equipment.controller");
const { protect, restrictTo } = require("../middlewares/auth.middleware");
const { USER_ROLES } = require("../constant");

const router = express.Router();

router.get("/", protect, controller.getEquipments);
router.get("/:id", protect, controller.getEquipmentDetail);
router.post("/", protect, controller.createEquipment);
router.put("/:id", protect, controller.updateEquipment);
router.delete("/:id", protect, controller.deleteEquipment);

module.exports = router;
