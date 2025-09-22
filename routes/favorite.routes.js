const express = require("express");
const controller = require("../controllers/favorite.controller");
const { protect, restrictTo } = require("../middlewares/auth.middleware");
const { USER_ROLES } = require("../constant");

const router = express.Router();

router.get("/", protect, restrictTo(USER_ROLES.DEALER, USER_ROLES.ADMIN), controller.getFavorite);
router.get("/:id", protect, restrictTo(USER_ROLES.DEALER, USER_ROLES.ADMIN), controller.getFavoriteDetail);
router.post("/", protect, restrictTo(USER_ROLES.DEALER, USER_ROLES.ADMIN), controller.createFavorite);
router.put("/:id", protect, restrictTo(USER_ROLES.DEALER, USER_ROLES.ADMIN), controller.updateFavorite);
router.delete("/:id", protect, restrictTo(USER_ROLES.DEALER, USER_ROLES.ADMIN), controller.deleteFavorite);

module.exports = router;
