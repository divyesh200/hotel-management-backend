const Equipment = require("../models/equipment.model")

class EquipmentService {
    async getEquipment(query) {
        let filter = {};
        let search = {};
        if (query.search) {
            try {
                search = JSON.parse(query.search)
            } catch (error) {
                console.error("Invalid search JSON", error);
            }
        }
        if (search.name) filter.name = { $regex: search.name, $options: "i" };

        // pagination 
        const pageNumber = parseInt(query.pageNumber) || 1;
        const recordsPerPage = parseInt(query.recordsPerPage) || 1;
        const skip = (pageNumber - 1) * recordsPerPage;

        // 🔹 Sorting
        let sort = { createdAt: -1 };
        if (query.sortBy) {
            const sortOrder = query.sortOrder === 'asc' ? 1 : -1; // asc = 1, desc = -1
            sort = { [query.sortBy]: sortOrder }
        }

        let equipmentQuery = Equipment.find(filter).populate("user", "name _id").sort(sort);
        if (!query.showAll || query.showAll === "false") {
            equipmentQuery = equipmentQuery.skip(skip).limit(recordsPerPage);
        }
        const category = await equipmentQuery;
        const total = await Equipment.countDocuments(filter);
        return {
            data: category,
            pager: {
                total,
                pageNumber,
                recordsPerPage,
                totalPages: Math.ceil(total / recordsPerPage)
            }
        };
    }
    async createEquipment(data) {
        const category = new Equipment(data);
        return category.save();
    }
    async getEquipmentById(id) {
        return Equipment.findById(id).populate("user", "name _id");
    }
    async updateEquipment(id, data) {
        return Equipment.findByIdAndUpdate(id, data, { new: true });
    }
    async deleteEquipment(id) {
        return Equipment.findByIdAndDelete(id);
    }
}

const categoryService = new EquipmentService();
module.exports = categoryService