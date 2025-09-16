const Hotel = require("../models/hotel.model")

class HotelService {
    async getHotel(query) {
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
        if (search.rating) filter.rating = search.rating;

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

        let hotelQuery = Hotel.find(filter).populate("user", "name _id").sort(sort);
        if (!query.showAll || query.showAll === "false") {
            hotelQuery = hotelQuery.skip(skip).limit(recordsPerPage);
        }
        const hotels = await hotelQuery;
        const total = await Hotel.countDocuments(filter);
        return {
            data: hotels,
            pager: {
                total,
                pageNumber,
                recordsPerPage,
                totalPages: Math.ceil(total / recordsPerPage)
            }
        };
    }
    async createHotel(data) {
        const hotel = new Hotel(data);
        return hotel.save();
    }
    async getHotelById(id) {
        return Hotel.findById(id).populate("user", "name _id");
    }
    async updateHotel(id, data) {
        return Hotel.findByIdAndUpdate(id, data, { new: true });
    }
    async deleteHotel(id) {
        return Hotel.findByIdAndDelete(id);
    }
}

const hotelService = new HotelService();
module.exports = hotelService