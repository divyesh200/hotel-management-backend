const express = require("express");
const controller = require("../controllers/hotel.controller");

const router = express.Router();

router.get("/", controller.getHotels);
router.get("/:id", controller.getHotelDetail);
router.post("/", controller.createHotel);
router.put("/:id", controller.updateHotel);
router.delete("/:id", controller.deleteHotel);

module.exports = router;
