const express = require("express");
const controller = require("../controllers/hotel.controller");
const { USER_ROLES } = require("../constant");
const { restrictTo, protect } = require("../middlewares/auth.middleware");

const router = express.Router();

router.get("/", controller.getHotels);
router.get("/:id", controller.getHotelDetail);
router.post("/", protect, restrictTo(USER_ROLES.DEALER, USER_ROLES.ADMIN), controller.createHotel);
router.put("/:id", protect, restrictTo(USER_ROLES.DEALER, USER_ROLES.ADMIN), controller.updateHotel);
router.delete("/:id", protect, restrictTo(USER_ROLES.DEALER, USER_ROLES.ADMIN), controller.deleteHotel);

module.exports = router;
