const express = require("express");
const hotelController = require("../controllers/hotel.controller");

const router = express.Router();

router.get("/", hotelController.getHotels);
router.get("/:id", hotelController.getHotelDetail);
router.post("/", hotelController.createHotel);
router.put("/:id", hotelController.updateHotel);
router.delete("/:id", hotelController.deleteHotel);

module.exports = router;
