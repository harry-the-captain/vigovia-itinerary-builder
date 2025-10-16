import React from 'react';

const PaymentSection = ({ formData, setFormData }) => {
  const addInstallment = () => {
    setFormData({
      ...formData,
      paymentPlan: {
        ...formData.paymentPlan,
        installments: [
          ...formData.paymentPlan.installments,
          { date: '', amount: '', description: '' }
        ]
      }
    });
  };

  return (
    <div className="mb-8">
      <h3 className="text-xl font-bold text-purple-900 mb-4">Payment Plan</h3>
      <div className="grid grid-cols-2 gap-4 mb-4">
        <input
          type="text"
          placeholder="Total Amount (₹)"
          className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
          value={formData.paymentPlan.totalAmount}
          onChange={(e) => setFormData({
            ...formData,
            paymentPlan: { ...formData.paymentPlan, totalAmount: e.target.value }
          })}
        />
        <input
          type="text"
          placeholder="TCS Amount"
          className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
          value={formData.paymentPlan.tcs}
          onChange={(e) => setFormData({
            ...formData,
            paymentPlan: { ...formData.paymentPlan, tcs: e.target.value }
          })}
        />
      </div>

      <button
        onClick={addInstallment}
        className="text-purple-600 hover:text-purple-800 text-sm font-semibold mb-3"
      >
        + Add Installment
      </button>

      {formData.paymentPlan.installments.map((inst, index) => (
        <div key={index} className="grid grid-cols-3 gap-3 mb-3">
          <input
            type="date"
            placeholder="Due Date"
            className="p-2 border border-gray-300 rounded focus:ring-2 focus:ring-purple-500"
            value={inst.date}
            onChange={(e) => {
              const newInst = [...formData.paymentPlan.installments];
              newInst[index].date = e.target.value;
              setFormData({
                ...formData,
                paymentPlan: { ...formData.paymentPlan, installments: newInst }
              });
            }}
          />
          <input
            type="text"
            placeholder="Amount"
            className="p-2 border border-gray-300 rounded focus:ring-2 focus:ring-purple-500"
            value={inst.amount}
            onChange={(e) => {
              const newInst = [...formData.paymentPlan.installments];
              newInst[index].amount = e.target.value;
              setFormData({
                ...formData,
                paymentPlan: { ...formData.paymentPlan, installments: newInst }
              });
            }}
          />
          <input
            type="text"
            placeholder="Description"
            className="p-2 border border-gray-300 rounded focus:ring-2 focus:ring-purple-500"
            value={inst.description}
            onChange={(e) => {
              const newInst = [...formData.paymentPlan.installments];
              newInst[index].description = e.target.value;
              setFormData({
                ...formData,
                paymentPlan: { ...formData.paymentPlan, installments: newInst }
              });
            }}
          />
        </div>
      ))}
    </div>
  );
};

export default PaymentSection;