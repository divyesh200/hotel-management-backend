const Category = require("../models/category.model")

class CategoryService {
    async getCategory(query) {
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

        let categoryQuery = Category.find(filter).populate("user", "name _id").sort(sort);
        if (!query.showAll || query.showAll === "false") {
            categoryQuery = categoryQuery.skip(skip).limit(recordsPerPage);
        }
        const category = await categoryQuery;
        const total = await Category.countDocuments(filter);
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
    async createCategory(data) {
        const category = new Category(data);
        return category.save();
    }
    async getCategoryById(id) {
        return Category.findById(id).populate("user", "name _id");
    }
    async updateCategory(id, data) {
        return Category.findByIdAndUpdate(id, data, { new: true });
    }
    async deleteCategory(id) {
        return Category.findByIdAndDelete(id);
    }
}

const categoryService = new CategoryService();
module.exports = categoryService