const Hotel = require("../models/hotel.model")

class HotelService {
    async getHotel() {
        return Hotel.find()
    }
    async createHotel(data) {
        const hotel = new Hotel(data);
        return hotel.save();
    }
    async getHotelById(id) {
        return Hotel.findById(id);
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