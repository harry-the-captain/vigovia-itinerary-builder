export const generatePDF = (formData) => {
  const printWindow = window.open('', '_blank');
  const pdfContent = generatePDFContent(formData);
  
  printWindow.document.write(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Singapore Itinerary</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body { 
            font-family: Arial, sans-serif; 
            background: #f5f5f5;
            padding: 20px;
          }
          .page {
            background: white;
            width: 210mm;
            margin: 0 auto 20px;
            padding: 15mm;
            box-shadow: 0 0 10px rgba(0,0,0,0.1);
          }
          .header {
            background: linear-gradient(135deg, #6B8DD6 0%, #8E7DBE 100%);
            color: white;
            padding: 30px;
            border-radius: 15px;
            text-align: center;
            margin-bottom: 20px;
          }
          .header h1 { font-size: 28px; margin-bottom: 5px; }
          .header p { font-size: 14px; }
          .greeting {
            background: #f8f8f8;
            padding: 15px;
            border-radius: 10px;
            margin-bottom: 20px;
          }
          .day-section {
            margin-bottom: 25px;
            page-break-inside: avoid;
          }
          .day-header {
            background: #4A3B6B;
            color: white;
            padding: 15px;
            border-radius: 10px;
            margin-bottom: 15px;
          }
          .activity-card {
            display: flex;
            background: #f9f9f9;
            padding: 15px;
            border-radius: 10px;
            margin-bottom: 12px;
            border-left: 4px solid #8E7DBE;
          }
          .activity-icon {
            background: #4A3B6B;
            color: white;
            width: 40px;
            height: 40px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-right: 15px;
            flex-shrink: 0;
          }
          .flight-summary {
            background: #f0f0f0;
            padding: 15px;
            border-radius: 10px;
            margin-bottom: 20px;
          }
          .flight-row {
            padding: 10px;
            border-bottom: 1px solid #ddd;
            display: flex;
            justify-content: space-between;
          }
          .section-title {
            background: #4A3B6B;
            color: white;
            padding: 10px 20px;
            border-radius: 25px;
            display: inline-block;
            margin-bottom: 15px;
            font-weight: bold;
          }
          .hotel-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 20px;
          }
          .hotel-table th {
            background: #4A3B6B;
            color: white;
            padding: 12px;
            text-align: left;
          }
          .hotel-table td {
            padding: 12px;
            border-bottom: 1px solid #ddd;
          }
          .payment-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 20px;
          }
          .payment-table th {
            background: #4A3B6B;
            color: white;
            padding: 12px;
          }
          .payment-table td {
            padding: 12px;
            border-bottom: 1px solid #ddd;
          }
          .cta-button {
            background: #4A3B6B;
            color: white;
            padding: 15px 40px;
            border-radius: 25px;
            text-align: center;
            font-weight: bold;
            margin: 20px auto;
            display: block;
            width: fit-content;
          }
          .footer {
            text-align: center;
            padding: 20px;
            border-top: 2px solid #4A3B6B;
            margin-top: 30px;
          }
          .logo {
            color: #4A3B6B;
            font-size: 24px;
            font-weight: bold;
            margin-bottom: 10px;
          }
          @media print {
            body { padding: 0; background: white; }
            .page { box-shadow: none; page-break-after: always; }
          }
        </style>
      </head>
      <body>
        ${pdfContent}
      </body>
    </html>
  `);
  
  printWindow.document.close();
  setTimeout(() => {
    printWindow.print();
  }, 250);
};

const generatePDFContent = (formData) => {
  return `
    <div class="page">
      <div class="header">
        <div class="logo">vigovia</div>
        <h1>Singapore Itinerary</h1>
        <p>${formData.days.length} Days, ${formData.days.length - 1} Nights</p>
      </div>
      
      <div class="greeting">
        <strong>Hi, ${formData.clientName || 'Rohul'}!</strong>
        <p>Departure Date: ${formData.departureDate || '26-Nov-2024'} | Return Date: ${formData.returnDate || '29-Nov-2024'}</p>
      </div>

      ${formData.days.map((day, idx) => `
        <div class="day-section">
          <div class="day-header">
            <h2>Day ${idx + 1}</h2>
            <p>${day.date || `Day ${idx + 1} of your journey`}</p>
          </div>

          ${day.activities.map(activity => activity.description ? `
            <div class="activity-card">
              <div class="activity-icon">${activity.time[0]}</div>
              <div>
                <strong>${activity.time}</strong>
                <p>${activity.description}</p>
                ${activity.venue ? `<p><em>${activity.venue}</em></p>` : ''}
                ${activity.timing ? `<p>Timing: ${activity.timing}</p>` : ''}
              </div>
            </div>
          ` : '').join('')}

          ${day.flights.length > 0 ? `
            <div class="flight-summary">
              <div class="section-title">Flight Summary</div>
              ${day.flights.map(flight => `
                <div class="flight-row">
                  <span>${flight.flightNumber}</span>
                  <span>${flight.route}</span>
                  <span>${flight.departure} - ${flight.arrival}</span>
                </div>
              `).join('')}
            </div>
          ` : ''}
        </div>
      `).join('')}
    </div>

    <div class="page">
      ${formData.hotels.length > 0 ? `
        <div class="section-title">Hotel Bookings</div>
        <table class="hotel-table">
          <thead>
            <tr>
              <th>City</th>
              <th>Check-in</th>
              <th>Check-out</th>
              <th>Nights</th>
              <th>Hotel Name</th>
            </tr>
          </thead>
          <tbody>
            ${formData.hotels.map(hotel => `
              <tr>
                <td>${hotel.city}</td>
                <td>${hotel.checkIn}</td>
                <td>${hotel.checkOut}</td>
                <td>${hotel.nights}</td>
                <td>${hotel.hotelName}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      ` : ''}

      ${formData.paymentPlan.totalAmount ? `
        <div class="section-title">Payment Plan</div>
        <table class="payment-table">
          <thead>
            <tr>
              <th>Installment</th>
              <th>Amount</th>
              <th>Due Date</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Total Amount</td>
              <td>₹${formData.paymentPlan.totalAmount}</td>
              <td>-</td>
            </tr>
            ${formData.paymentPlan.installments.map((inst, idx) => `
              <tr>
                <td>Installment ${idx + 1}</td>
                <td>₹${inst.amount}</td>
                <td>${inst.date}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      ` : ''}

      <div class="cta-button">PLAN. PACK. GO!</div>

      <div class="footer">
        <div class="logo">vigovia</div>
        <p>Vigovia Tech Pvt. Ltr</p>
      </div>
    </div>
  `;
}
