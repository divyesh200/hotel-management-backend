const services = require("../services/category.service");
const HTTP_STATUS = require("../utils/httpStatus.util");
const MESSAGES = require("../utils/message.util");
const checkOwnership = require("../utils/ownership.util");
const createResponse = require("../utils/response.util");

class CategoryController {
    async getCategory(req, res, next) {
        try {
            const category = await services.getCategory(req.query);
            return createResponse({
                res,
                status: HTTP_STATUS.OK,
                message: MESSAGES.CATEGORY.FETCH_SUCCESS,
                payload: category
            })
        } catch (error) {
            console.log("Get CATEGORY ERROR >>> ", error);
        }
    }
    async getCategoryDetail(req, res, next) {
        try {
            const category = await services.getCategoryById(req.params.id)
            if (!category) {
                return createResponse({
                    res,
                    status: HTTP_STATUS.NOT_FOUND,
                    message: MESSAGES.CATEGORY.NOT_FOUND,
                });
            }
            return createResponse({
                res,
                status: HTTP_STATUS.OK,
                message: MESSAGES.CATEGORY.FETCH_SUCCESS,
                payload: category,
            });
        } catch (error) {
            console.log("Get Single CATEGORY ERROR >>> ", error);
            next(error);
        }
    }
    async createCategory(req, res, next) {
        const formData = { ...req.body, user: req.user.id }
        try {
            const category = await services.createCategory(formData);
            createResponse({
                res,
                status: HTTP_STATUS.CREATED,
                message: MESSAGES.CATEGORY.CREATE_SUCCESS,
                payload: category
            });
        } catch (error) {
            console.log("Create Category Error >>> ", error);
        }
    }
    async updateCategory(req, res, next) {
        try {
            const categoryData = await services.getCategoryById(req.params.id)
            const errorCheck = checkOwnership({ resource: categoryData, userId: req.user.id, resourceName: "Equipment" });
            if (errorCheck) {
                return createResponse({ res, ...errorCheck });
            }
            const category = await services.updateCategory(req.params.id, req.body);
            if (!category) {
                return createResponse({
                    res,
                    status: HTTP_STATUS.NOT_FOUND,
                    message: MESSAGES.CATEGORY.NOT_FOUND,
                });
            }
            return createResponse({
                res,
                status: HTTP_STATUS.OK,
                message: MESSAGES.CATEGORY.UPDATE_SUCCESS,
                payload: category,
            });
        } catch (error) {
            console.log("Update CATEGORY ERROR >>> ", error);
            next(error);
        }
    }
    async deleteCategory(req, res, next) {
        try {
            const categoryData = await services.getCategoryById(req.params.id)

            const errorCheck = checkOwnership({ resource: categoryData, userId: req.user.id, resourceName: "Equipment" });
            if (errorCheck) {
                return createResponse({ res, ...errorCheck });
            }
            await services.deleteCategory(req.params.id);

            return createResponse({
                res,
                status: HTTP_STATUS.OK,
                message: MESSAGES.CATEGORY.DELETE_SUCCESS,
            });
        } catch (error) {
            console.log("Delete CATEGORY ERROR >>> ", error);
            next(error);
        }
    }
}


const categoryController = new CategoryController();
module.exports = categoryController;