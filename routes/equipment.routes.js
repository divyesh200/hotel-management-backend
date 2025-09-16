const express = require("express");
const {
    createEquipment,
    getEquipments,
    updateEquipment,
    deleteEquipment,
} = require("../controllers/equipment.controller");
const { protect } = require("../middlewares/auth.middleware");

const router = express.Router();

// Only logged-in users (owners/admins) can manage equipments
router.post("/", protect, createEquipment);
router.get("/", getEquipments);
router.put("/:id", protect, updateEquipment);
router.delete("/:id", protect, deleteEquipment);

module.exports = router;
