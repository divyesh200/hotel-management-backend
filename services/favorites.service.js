const Favorites = require("../models/favorites.model")

class FavoritesService {
    async getFavorites(query) {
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

        let categoryQuery = Favorites.find(filter).populate("user", "name _id").populate("rooms", "name _id").sort(sort);
        if (!query.showAll || query.showAll === "false") {
            categoryQuery = categoryQuery.skip(skip).limit(recordsPerPage);
        }
        const favorites = await categoryQuery;
        const total = await Favorites.countDocuments(filter);
        return {
            data: favorites,
            pager: {
                total,
                pageNumber,
                recordsPerPage,
                totalPages: Math.ceil(total / recordsPerPage)
            }
        };
    }
    async createFavorites(data) {
        const favorites = new Favorites(data);
        return favorites.save();
    }
    async getFavoritesById(id) {
        return Favorites.findById(id).populate("user", "name _id");
    }
    async updateFavorites(id, data) {
        return Favorites.findByIdAndUpdate(id, data, { new: true });
    }
    async deleteFavorites(id) {
        return Favorites.findByIdAndDelete(id);
    }
}

const favoritesService = new FavoritesService();
module.exports = favoritesService