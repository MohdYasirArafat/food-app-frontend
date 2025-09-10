import React, { useEffect, useState } from "react";
import axios from "axios";
import {Link} from "react-router-dom"
import { MdDeleteOutline } from "react-icons/md";

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);

  const fetchOrders = () => {
    axios
      .get("https://food-app-backend-50ms.onrender.com/api/orders")
      .then((res) => setOrders(res.data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchOrders();
  }, []);


   const token = localStorage.getItem("token");

    const deletedata = (id) => {
      if (!id) return console.error("ID is undefined!");
  
      axios
        .delete(`https://food-app-backend-50ms.onrender.com/api/orders/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        .then((res) => {
          console.log(res.data);
          setOrders(orders.filter((order) => order._id !== id));
        })
        .catch((err) => console.error(err));
    };

  const handleStatusChange = (orderId, newStatus) => {
    axios
      .put(`https://food-app-backend-50ms.onrender.com/api/orders/${orderId}/status`, {
        status: newStatus,
      })
      .then(() => fetchOrders())
      .catch((err) => console.error("Error updating status:", err));
  };

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6">
      <h2 className="text-xl md:text-2xl font-bold mb-6">All User Orders</h2>
      <button> <Link className="text-center text-xl md:text-2xl font-bold mb-6 underline " to="/">Go Back Home</Link></button>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-green-500 border rounded-xl shadow-md text-sm md:text-base">
          <thead>
            <tr className="bg-gray-100 text-left">
              {[
                "Order ID",
                "User",
                "Email",
                "Products",
                "Total",
                "Payment",
                "Status",
                "Date",
                "Action",
                "Delete"
              ].map((header, i) => (
                <th key={i} className="px-3 py-2 border">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr
                key={order._id}
                className="border-b hover:bg-gray-50 transition"
              >
                <td className="px-3 py-2">{order._id}</td>
                <td className="px-3 py-2">{order.userId?.name}</td>
                <td className="px-3 py-2">{order.userId?.email}</td>
                <td className="px-3 py-2">
                  {order.items.map((item, i) => (
                    <div key={i}>
                      {item.name} × {item.quantity} (₹{item.price})
                    </div>
                  ))}
                </td>
                <td className="px-3 py-2">₹{order.finalTotal}</td>
                <td className="px-3 py-2">{order.payment}</td>
                <td className="px-3 py-2">{order.status}</td>
                <td className="px-3 py-2">
                  {new Date(order.createdAt).toLocaleString()}
                </td>
                <td className="px-3 py-2 ">
                  <select
                    value={order.status}
                    onChange={(e) =>
                      handleStatusChange(order._id, e.target.value)
                    }
                    className="border p-1 rounded text-sm bg-white"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Confirmed">Confirmed</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </td>
                 <td className="px-4 py-3 text-red-600 hover:text-red-800">
                      {/* <button onClick={() => deletedata(item._id)}> */}
                      <button onClick={() => deletedata(order._id)}>
                        <MdDeleteOutline className="inline-block text-xl" />
                        </button>
                      </td>
              </tr>
            ))}
          </tbody>
         
        </table>
      </div>
    </div>
  );
};

export default AdminOrders;

