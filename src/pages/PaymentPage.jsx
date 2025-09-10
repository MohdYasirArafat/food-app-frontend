import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const PaymentPage = () => {
  const navigate = useNavigate();
  const order = JSON.parse(localStorage.getItem("pendingOrder"));
  const [payment, setPayment] = useState("COD");

  const handlePlaceOrder = () => {
    if (!order) return;

    const finalOrder = {
      userId: order.userId,
      items: order.items.map((item) => ({
        productId: item.productId || item._id || item.id,
        name: item.name,
        quantity: item.quantity || 1,
        price: item.price,
      })),
      subtotal: order.subtotal,
      discount: order.discount,
      finalTotal: order.finalTotal,
      address: order.address,
      payment,
    };

    axios
      .post("https://food-app-backend-50ms.onrender.com/api/orders", finalOrder)
      .then((res) => {
        localStorage.removeItem("pendingOrder");
        navigate("/success");
      })
      .catch((err) => console.error(" Order error:", err.response?.data || err));
  };

  if (!order) return <p>No order found. Go back to checkout.</p>;

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-6">
      <h2 className="text-xl md:text-2xl font-bold mb-4">Payment</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Order Summary */}
        <div className="bg-gray-50 p-4 rounded-xl shadow-md">
          <h3 className="text-lg font-semibold mb-2">Order Summary</h3>
          <p>
            Total Amount:{" "}
            <span className="font-bold">₹{order.finalTotal}</span>
          </p>
        </div>

        {/* Payment Options */}
        <div className="bg-white p-4 rounded-xl shadow-md">
          <h3 className="text-lg font-semibold mb-3">Select Payment Method</h3>
          <div className="space-y-2 text-sm">
            {["COD", "UPI", "Card"].map((method) => (
              <label key={method} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="payment"
                  value={method}
                  checked={payment === method}
                  onChange={(e) => setPayment(e.target.value)}
                />
                {method === "COD"
                  ? "Cash on Delivery"
                  : method === "UPI"
                  ? "UPI"
                  : "Credit / Debit Card"}
              </label>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 text-center">
        <button
          onClick={handlePlaceOrder}
          className="w-full md:w-auto bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
        >
          Place Order
        </button>
      </div>
    </div>
  );
};

export default PaymentPage;
