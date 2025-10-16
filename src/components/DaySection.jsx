import React from 'react';
import { Plus, Trash2 } from 'lucide-react';

const DaySection = ({ formData, setFormData }) => {
  const addDay = () => {
    setFormData({
      ...formData,
      days: [
        ...formData.days,
        {
          date: '',
          activities: [
            { time: 'Morning', description: '', venue: '', timing: '' },
            { time: 'Afternoon', description: '', venue: '', timing: '' },
            { time: 'Evening', description: '', venue: '', timing: '' }
          ],
          flights: []
        }
      ]
    });
  };

  const removeDay = (index) => {
    const newDays = formData.days.filter((_, i) => i !== index);
    setFormData({ ...formData, days: newDays });
  };

  const updateActivity = (dayIndex, activityIndex, field, value) => {
    const newDays = [...formData.days];
    newDays[dayIndex].activities[activityIndex][field] = value;
    setFormData({ ...formData, days: newDays });
  };

  const addFlight = (dayIndex) => {
    const newDays = [...formData.days];
    newDays[dayIndex].flights.push({
      flightNumber: '',
      route: '',
      departure: '',
      arrival: ''
    });
    setFormData({ ...formData, days: newDays });
  };

  const updateFlight = (dayIndex, flightIndex, field, value) => {
    const newDays = [...formData.days];
    newDays[dayIndex].flights[flightIndex][field] = value;
    setFormData({ ...formData, days: newDays });
  };

  return (
    <div className="mb-8">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold text-purple-900">Daily Activities</h3>
        <button
          onClick={addDay}
          className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition"
        >
          <Plus size={20} />
          Add Day
        </button>
      </div>

      {formData.days.map((day, dayIndex) => (
        <div key={dayIndex} className="bg-purple-50 p-6 rounded-lg mb-4">
          <div className="flex justify-between items-center mb-4">
            <h4 className="text-lg font-semibold text-purple-900">Day {dayIndex + 1}</h4>
            {formData.days.length > 1 && (
              <button
                onClick={() => removeDay(dayIndex)}
                className="text-red-500 hover:text-red-700"
              >
                <Trash2 size={20} />
              </button>
            )}
          </div>

          <input
            type="text"
            placeholder="Date description"
            className="w-full p-3 border border-gray-300 rounded-lg mb-4 focus:ring-2 focus:ring-purple-500"
            value={day.date}
            onChange={(e) => {
              const newDays = [...formData.days];
              newDays[dayIndex].date = e.target.value;
              setFormData({ ...formData, days: newDays });
            }}
          />

          {day.activities.map((activity, actIndex) => (
            <div key={actIndex} className="bg-white p-4 rounded-lg mb-3">
              <div className="font-semibold text-purple-700 mb-2">{activity.time}</div>
              <input
                type="text"
                placeholder="Activity description"
                className="w-full p-2 border border-gray-300 rounded mb-2 focus:ring-2 focus:ring-purple-500"
                value={activity.description}
                onChange={(e) => updateActivity(dayIndex, actIndex, 'description', e.target.value)}
              />
              <input
                type="text"
                placeholder="Venue"
                className="w-full p-2 border border-gray-300 rounded mb-2 focus:ring-2 focus:ring-purple-500"
                value={activity.venue}
                onChange={(e) => updateActivity(dayIndex, actIndex, 'venue', e.target.value)}
              />
              <input
                type="text"
                placeholder="Timing"
                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-purple-500"
                value={activity.timing}
                onChange={(e) => updateActivity(dayIndex, actIndex, 'timing', e.target.value)}
              />
            </div>
          ))}

          <button
            onClick={() => addFlight(dayIndex)}
            className="text-purple-600 hover:text-purple-800 text-sm font-semibold mt-2"
          >
            + Add Flight Details
          </button>

          {day.flights.map((flight, flightIndex) => (
            <div key={flightIndex} className="bg-blue-50 p-4 rounded-lg mt-3">
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="Flight Number"
                  className="p-2 border border-gray-300 rounded focus:ring-2 focus:ring-purple-500"
                  value={flight.flightNumber}
                  onChange={(e) => updateFlight(dayIndex, flightIndex, 'flightNumber', e.target.value)}
                />
                <input
                  type="text"
                  placeholder="Route (e.g., DEL-SIN)"
                  className="p-2 border border-gray-300 rounded focus:ring-2 focus:ring-purple-500"
                  value={flight.route}
                  onChange={(e) => updateFlight(dayIndex, flightIndex, 'route', e.target.value)}
                />
                <input
                  type="text"
                  placeholder="Departure Time"
                  className="p-2 border border-gray-300 rounded focus:ring-2 focus:ring-purple-500"
                  value={flight.departure}
                  onChange={(e) => updateFlight(dayIndex, flightIndex, 'departure', e.target.value)}
                />
                <input
                  type="text"
                  placeholder="Arrival Time"
                  className="p-2 border border-gray-300 rounded focus:ring-2 focus:ring-purple-500"
                  value={flight.arrival}
                  onChange={(e) => updateFlight(dayIndex, flightIndex, 'arrival', e.target.value)}
                />
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default DaySection;