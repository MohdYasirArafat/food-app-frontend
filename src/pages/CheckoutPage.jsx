import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const CheckoutPage = () => {
  const cartItems = useSelector((state) => state.cart.cart);
  const [paymentMethod, setPaymentMethod] = useState("COD");

  const user = JSON.parse(localStorage.getItem("user"));
  const [address, setAddress] = useState("");
  const [discount] = useState(50);
  const navigate = useNavigate();

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );
  const finalTotal = subtotal - discount;

  const handleProceed = () => {
    const orderItems = cartItems.map((item) => ({
      productId: item._id || item.id,
      name: item.name,
      quantity: item.quantity || 1,
      price: item.price,
    }));

    const orderData = {
      userId: user?.id,
      items: orderItems,
      subtotal,
      discount,
      finalTotal,
      address,
      payment: paymentMethod,
    };

    localStorage.setItem("pendingOrder", JSON.stringify(orderData));
    navigate("/payment");
  };

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-6">
      <h2 className="text-xl md:text-2xl font-bold mb-4">Checkout</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* User + Address */}
        <div className="bg-white p-4 rounded-xl shadow-md">
          <h3 className="text-lg font-semibold mb-2">User Details</h3>
          <p className="text-sm">Name: {user?.name}</p>
          <p className="text-sm mb-4">Email: {user?.email}</p>

          <h3 className="text-lg font-semibold mb-2">Delivery Address</h3>
          <textarea
            className="w-full border p-2 rounded-md text-sm"
            rows="3"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Enter delivery address"
          />
        </div>

        {/* Order Summary */}
        <div className="bg-gray-50 p-4 rounded-xl shadow-md">
          <h3 className="text-lg font-semibold mb-2">Order Summary</h3>
          {cartItems.map((item, i) => (
            <div
              key={i}
              className="flex justify-between text-sm mb-1 border-b pb-1"
            >
              <span>
                {item.name} × {item.qty}
              </span>
              <span>₹{item.price * item.qty}</span>
            </div>
          ))}
          <div className="mt-3 text-sm">
            <p>Subtotal: ₹{subtotal}</p>
            <p>Discount: -₹{discount}</p>
            <p className="font-bold text-base">
              Final Total: ₹{finalTotal}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6 text-center">
        <button
          onClick={handleProceed}
          className="w-full md:w-auto bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Proceed to Payment
        </button>
      </div>
    </div>
  );
};

export default CheckoutPage;

