import React, { useState } from 'react';
import { Download } from 'lucide-react';
import DaySection from './DaySection';
import HotelSection from './HotelSection';
import PaymentSection from './PaymentSection';
import { generatePDF } from './PDFGenerator';

const ItineraryForm = () => {
  const [formData, setFormData] = useState({
    clientName: '',
    departureDate: '',
    returnDate: '',
    days: [
      {
        date: '',
        activities: [
          { time: 'Morning', description: '', venue: '', timing: '' },
          { time: 'Afternoon', description: '', venue: '', timing: '' },
          { time: 'Evening', description: '', venue: '', timing: '' }
        ],
        flights: []
      }
    ],
    hotels: [],
    importantNotes: {
      passportValidity: '',
      advancedVisaApp: '',
      theProcess: '',
      printAllDocs: ''
    },
    scope: {
      included: [],
      notIncluded: []
    },
    inclusions: {
      visaFee: false,
      flightTickets: false,
      airportTransfers: false,
      touristVisa: false
    },
    paymentPlan: {
      totalAmount: '',
      tcs: '',
      installments: []
    },
    visaDetails: {
      visaType: '',
      validity: '',
      processingDate: ''
    }
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl p-8 mb-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-purple-900 mb-2">vigovia</h1>
            <h2 className="text-2xl font-semibold text-gray-700">Itinerary Builder</h2>
            <p className="text-gray-500 mt-2">Create your perfect travel plan</p>
          </div>

          {/* Basic Information */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-purple-900 mb-4">Basic Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                type="text"
                placeholder="Client Name"
                className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                value={formData.clientName}
                onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
              />
              <input
                type="date"
                placeholder="Departure Date"
                className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                value={formData.departureDate}
                onChange={(e) => setFormData({ ...formData, departureDate: e.target.value })}
              />
              <input
                type="date"
                placeholder="Return Date"
                className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                value={formData.returnDate}
                onChange={(e) => setFormData({ ...formData, returnDate: e.target.value })}
              />
            </div>
          </div>

          {/* Days Section */}
          <DaySection formData={formData} setFormData={setFormData} />

          {/* Hotels Section */}
          <HotelSection formData={formData} setFormData={setFormData} />

          {/* Payment Section */}
          <PaymentSection formData={formData} setFormData={setFormData} />

          {/* Generate Button */}
          <button
            onClick={() => generatePDF(formData)}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:from-purple-700 hover:to-blue-700 transition flex items-center justify-center gap-3 shadow-lg"
          >
            <Download size={24} />
            Generate Itinerary PDF
          </button>
        </div>
      </div>
    </div>
  );
};

export default ItineraryForm;