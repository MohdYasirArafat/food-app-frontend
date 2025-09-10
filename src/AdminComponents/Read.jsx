import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { CiEdit } from "react-icons/ci";
import { MdDeleteOutline } from "react-icons/md";
import AdminNavbar from "./AdminNavbar";
import Footer from "../Components/Footer";

// Redux
import { useDispatch, useSelector } from "react-redux";
import { setSearch } from "../redux/slices/SearchSlice";

function Read() {
  const dispatch = useDispatch();
  const search = useSelector((state) => state.search.search); // get search from Redux
  const [items, setItems] = useState([]);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("https://food-app-backend-50ms.onrender.com/api/items", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setItems(res.data);
      } catch (err) {
        console.error("Error fetching items:", err);
      }
    };

    fetchItems();
  }, []);

  const token = localStorage.getItem("token");

  const deletedata = (id) => {
    if (!id) return console.error("ID is undefined!");

    axios
      .delete(`https://food-app-backend-50ms.onrender.com/api/items/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        console.log(res.data);
        setItems(items.filter((item) => item._id !== id));
      })
      .catch((err) => console.error(err));
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <AdminNavbar />

      {/* Page content */}
      <div className="flex-grow px-4">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Read
        </h2>

        {/* Search */}
        <input
          type="search"
          placeholder="Search Here"
          autoComplete="off"
          onChange={(e) => dispatch(setSearch(e.target.value))}
          className="p-3 border border-gray-400 text-sm rounded-lg outline-none w-full lg:w-[25vw] mb-4"
        />

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-100 text-gray-600 text-xs uppercase">
              <tr>
                <th className="px-4 py-3 text-left">Image</th>
                <th className="px-4 py-3 text-left">Name</th>
                <th className="px-4 py-3 text-left">Price</th>
                <th className="px-4 py-3 text-left">Description</th>
                <th className="px-4 py-3 text-left">Category</th>
                <th className="px-4 py-3 text-left">Rating</th>
                <th className="px-4 py-3 text-left">Edit</th>
                <th className="px-4 py-3 text-left">Delete</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {items
                .filter((item) =>
                  item.name.toLowerCase().includes(search.toLowerCase())
                )
                .map((item) => (
                  <tr key={item._id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 whitespace-nowrap">
                      <img
                        src={`https://food-app-backend-50ms.onrender.com${item.img}`}
                        alt="food"
                        className="h-10 w-10 object-cover rounded"
                      />
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">{item.name}</td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      Rs {item.price}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      {item.desc.length > 60
                        ? item.desc.slice(0, 60) + "..."
                        : item.desc}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      {item.category}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      {item.rating}
                    </td>
                    <td className="px-4 py-3">
                      <Link to={`/update/${item._id}`}>
                        <CiEdit className="inline-block text-xl text-blue-600 hover:text-blue-800" />
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-red-600 hover:text-red-800">
                      <button onClick={() => deletedata(item._id)}>
                        <MdDeleteOutline className="inline-block text-xl" />
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default Read;
