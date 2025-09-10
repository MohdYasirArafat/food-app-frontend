import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import AdminNavbar from "./AdminNavbar";
import Footer from "../Components/Footer";

function Create() {
  let navigate = useNavigate();

  // let [img, setImg] = useState("");
  let [img, setImg] = useState(null); // use null instead of ""
  let [name, setName] = useState("");
  let [price, setPrice] = useState("");
  let [desc, setDesc] = useState("");
  let [category, setCategory] = useState("");
  let [rating, setRating] = useState("");

  const [isMenuOpen, setIsMenuOpen] = useState(false);


 const submitdata = async (e) => {
  e.preventDefault(); // prevent default form submission

  const token = localStorage.getItem("token");

  // If using file upload
  const formData = new FormData();
  if (img) formData.append("img", img); // only append if a file is selected
  formData.append("name", name);
  formData.append("price", price);
  formData.append("desc", desc);
  formData.append("category", category);
  formData.append("rating", rating);

  try {
      const res = await axios.post("https://food-app-backend-50ms.onrender.com/api/items", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });
      console.log("Item created:", res.data);
      // navigate("/dashboard"); // navigate after successful creation
      navigate("/"); // navigate after successful creation
    } catch (err) {
      console.error("Failed to create item:", err);
    }
  };



  return (
    <>
      {/* Navbar */}
      <AdminNavbar />

      <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
        <form
          method="post"
          onSubmit={submitdata}
          className="w-full max-w-sm bg-white p-6 rounded-lg shadow-md"
        >
          <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
            Create
          </h2>

          <div className="mb-3">
  <label className="block text-gray-700 text-sm mb-1">Upload Image</label>
  <input
    type="file"
    name="img"
    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
    onChange={(e) => setImg(e.target.files[0])} // grab the actual file
  />
</div>


          <div className="mb-3">
            <label className="block text-gray-700 text-sm mb-1">Name</label>
            <input
              type="text"
              name="name"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter name"
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="block text-gray-700 text-sm mb-1">Price</label>
            <input
              type="number"
              name="price"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter price"
              onChange={(e) => setPrice(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="block text-gray-700 text-sm mb-1">
              Description
            </label>
            <textarea
              name="desc"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter description"
              onChange={(e) => setDesc(e.target.value)}
            ></textarea>
          </div>

          <div className="mb-3">
            <label className="block text-gray-700 text-sm mb-1">Category</label>
            <input
              type="text"
              name="category"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter category"
              onChange={(e) => setCategory(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="block text-gray-700 text-sm mb-1">Rating</label>
            <input
              type="number"
              name="rating"
              min="0"
              max="5"
              step="0.1"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter rating (e.g. 4.5)"
              onChange={(e) => setRating(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <input
              type="submit"
              className="w-full bg-blue-600 text-white font-medium py-2 rounded-md hover:bg-blue-700 transition duration-300"
            />
          </div>
        </form>
      </div>

      {/* Footer - always at bottom */}
      <Footer />
    </>
  );
}

export default Create;
