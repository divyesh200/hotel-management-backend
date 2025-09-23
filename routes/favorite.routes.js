const express = require("express");
const controller = require("../controllers/favorite.controller");
const { protect, restrictTo } = require("../middlewares/auth.middleware");
const { USER_ROLES } = require("../constant");

const router = express.Router();


router.get("/me", protect, controller.getMyFavorites);

router.post("/hotel/:hotelId", protect, controller.addHotelToFavorites);
router.delete("/hotel/:hotelId", protect, controller.removeHotelFromFavorites);

router.post("/room/:roomId", protect, controller.addRoomToFavorites);
router.delete("/room/:roomId", protect, controller.removeRoomFromFavorites);

module.exports = router;
