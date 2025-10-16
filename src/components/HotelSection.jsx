import React from 'react';
import { Plus } from 'lucide-react';

const HotelSection = ({ formData, setFormData }) => {
  const addHotel = () => {
    setFormData({
      ...formData,
      hotels: [
        ...formData.hotels,
        {
          city: '',
          checkIn: '',
          checkOut: '',
          nights: '',
          hotelName: ''
        }
      ]
    });
  };

  const updateHotel = (index, field, value) => {
    const newHotels = [...formData.hotels];
    newHotels[index][field] = value;
    setFormData({ ...formData, hotels: newHotels });
  };

  return (
    <div className="mb-8">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold text-purple-900">Hotel Bookings</h3>
        <button
          onClick={addHotel}
          className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition"
        >
          <Plus size={20} />
          Add Hotel
        </button>
      </div>

      {formData.hotels.map((hotel, index) => (
        <div key={index} className="bg-purple-50 p-4 rounded-lg mb-3">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            <input
              type="text"
              placeholder="City"
              className="p-2 border border-gray-300 rounded focus:ring-2 focus:ring-purple-500"
              value={hotel.city}
              onChange={(e) => updateHotel(index, 'city', e.target.value)}
            />
            <input
              type="date"
              placeholder="Check-in"
              className="p-2 border border-gray-300 rounded focus:ring-2 focus:ring-purple-500"
              value={hotel.checkIn}
              onChange={(e) => updateHotel(index, 'checkIn', e.target.value)}
            />
            <input
              type="date"
              placeholder="Check-out"
              className="p-2 border border-gray-300 rounded focus:ring-2 focus:ring-purple-500"
              value={hotel.checkOut}
              onChange={(e) => updateHotel(index, 'checkOut', e.target.value)}
            />
            <input
              type="number"
              placeholder="Nights"
              className="p-2 border border-gray-300 rounded focus:ring-2 focus:ring-purple-500"
              value={hotel.nights}
              onChange={(e) => updateHotel(index, 'nights', e.target.value)}
            />
            <input
              type="text"
              placeholder="Hotel Name"
              className="p-2 border border-gray-300 rounded focus:ring-2 focus:ring-purple-500"
              value={hotel.hotelName}
              onChange={(e) => updateHotel(index, 'hotelName', e.target.value)}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default HotelSection;