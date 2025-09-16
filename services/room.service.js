const Room = require("../models/room.model")

class RoomService {
    async getRoom(query) {
        let filter = {};
        let search = {};

        // Parse search JSON if provided
        if (query.search) {
            try {
                search = JSON.parse(query.search);
            } catch (e) {
                console.error("Invalid search JSON", e);
            }
        }

        // Apply filters from search
        if (search.hotel) filter.hotel = search.hotel;
        if (search.type) filter.type = { $regex: search.type, $options: "i" };
        if (search.available) filter.available = search.available === "true";
        if (search.capacity) filter.capacity = { $gte: Number(search.capacity) };
        if (search.minPrice && search.maxPrice) {
            filter.price = { $gte: Number(search.minPrice), $lte: Number(search.maxPrice) };
        }

        // Pagination
        const pageNumber = parseInt(query.pageNumber) || 1;
        const recordsPerPage = parseInt(query.recordsPerPage) || 10;
        const skip = (pageNumber - 1) * recordsPerPage

        // 🔹 Sorting
        let sort = { createdAt: -1 }; // default = newest first
        if (query.sortBy) {
            const order = query.order === "asc" ? 1 : -1; // asc = 1, desc = -1
            sort = { [query.sortBy]: order };
        }

        let roomsQuery = Room.find(filter).populate("hotel", "name address").populate("user", "name _id").sort(sort);;

        if (!query.showAll || query.showAll === "false") {
            roomsQuery = roomsQuery.skip(skip).limit(recordsPerPage);
        }
        const rooms = await roomsQuery;
        const total = await Room.countDocuments(filter);

        return {
            data: rooms,
            pager: {
                total,
                pageNumber,
                recordsPerPage,
                totalPages: Math.ceil(total / recordsPerPage)
            }
        };
    }
    async createRoom(data) {
        const room = new Room(data);
        return room.save();
    }
    async getRoomById(id) {
        return Room.findById(id).populate("hotel", "name address").populate("user", "name _id");
    }
    async updateRoom(id, data) {
        return Room.findByIdAndUpdate(id, data, { new: true });
    }
    async deleteRoom(id) {
        return Room.findByIdAndDelete(id);
    }
}

const roomService = new RoomService();
module.exports = roomService