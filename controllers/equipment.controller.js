const Equipment = require("../models/equipment.model");
const services = require("../services/equipment.service");
const HTTP_STATUS = require("../utils/httpStatus.util");
const MESSAGES = require("../utils/message.util");
const checkOwnership = require("../utils/ownership.util");
const createResponse = require("../utils/response.util");


class EquipmentController {
  async getEquipments(req, res, next) {
    try {
      const hotel = await services.getEquipment(req.query);
      return createResponse({
        res,
        status: HTTP_STATUS.OK,
        message: MESSAGES.EQUIPMENT.FETCH_SUCCESS,
        payload: hotel
      })
    } catch (error) {
      console.log("Get EQUIPMENT ERROR >>> ", error);
    }
  }
  async getEquipmentDetail(req, res, next) {
    try {
      const equipment = await services.getEquipmentById(req.params.id)
      if (!equipment) {
        return createResponse({
          res,
          status: HTTP_STATUS.NOT_FOUND,
          message: MESSAGES.EQUIPMENT.NOT_FOUND,
        });
      }
      return createResponse({
        res,
        status: HTTP_STATUS.OK,
        message: MESSAGES.EQUIPMENT.FETCH_SUCCESS,
        payload: equipment,
      });
    } catch (error) {
      console.log("Get Single EQUIPMENT ERROR >>> ", error);
      next(error);
    }
  }
  async createEquipment(req, res, next) {
    const formData = { ...req.body, user: req.user.id }
    try {
      const equipment = await services.createEquipment(formData);
      createResponse({
        res,
        status: HTTP_STATUS.CREATED,
        message: MESSAGES.EQUIPMENT.CREATE_SUCCESS,
        payload: equipment
      });
    } catch (error) {
      console.log("Create Equipment Error >>> ", error);
    }
  }
  async updateEquipment(req, res, next) {
    try {
      const equipmentData = await services.getEquipmentById(req.params.id)
      const errorCheck = checkOwnership({ resource: equipmentData, userId: req.user.id, resourceName: "Equipment" });
      if (errorCheck) {
        return createResponse({ res, ...errorCheck });
      }
      const equipment = await services.updateEquipment(req.params.id, req.body);
      if (!equipment) {
        return createResponse({
          res,
          status: HTTP_STATUS.NOT_FOUND,
          message: MESSAGES.EQUIPMENT.NOT_FOUND,
        });
      }
      return createResponse({
        res,
        status: HTTP_STATUS.OK,
        message: MESSAGES.EQUIPMENT.UPDATE_SUCCESS,
        payload: equipment,
      });
    } catch (error) {
      console.log("Update EQUIPMENT ERROR >>> ", error);
      next(error);
    }
  }
  async deleteEquipment(req, res, next) {
    try {
      const hotelData = await services.getEquipmentById(req.params.id)

      const errorCheck = checkOwnership({ resource: hotelData, userId: req.user.id, resourceName: "Equipment" });
      if (errorCheck) {
        return createResponse({ res, ...errorCheck });
      }
      await services.deleteEquipment(req.params.id);

      return createResponse({
        res,
        status: HTTP_STATUS.OK,
        message: MESSAGES.EQUIPMENT.DELETE_SUCCESS,
      });
    } catch (error) {
      console.log("Delete EQUIPMENT ERROR >>> ", error);
      next(error);
    }
  }
}

const equipmentController = new EquipmentController();
module.exports = equipmentController

