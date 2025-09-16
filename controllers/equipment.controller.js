const Equipment = require("../models/equipment.model");

// Create equipment
exports.createEquipment = async (req, res) => {
  try {
    const equipment = await Equipment.create(req.body);
    res.status(201).json({ success: true, data: equipment });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Get all equipments
exports.getEquipments = async (req, res) => {
  try {
    const equipments = await Equipment.find();
    res.status(200).json({ success: true, data: equipments });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update equipment
exports.updateEquipment = async (req, res) => {
  try {
    const equipment = await Equipment.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!equipment) return res.status(404).json({ message: "Equipment not found" });
    res.status(200).json({ success: true, data: equipment });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Delete equipment
exports.deleteEquipment = async (req, res) => {
  try {
    const equipment = await Equipment.findByIdAndDelete(req.params.id);
    if (!equipment) return res.status(404).json({ message: "Equipment not found" });
    res.status(200).json({ success: true, message: "Equipment deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
