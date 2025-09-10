import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setCategory } from "../redux/slices/CategorySlice";
import axios from "axios";

const CategoryMenu = () => {
  const [categories, setCategories] = useState([]);
  const dispatch = useDispatch();
  const selectedCategory = useSelector((state) => state.category.category);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("https://food-app-backend-50ms.onrender.com/api/items", {
          headers: {
            Authorization: token ? `Bearer ${token}` : "",
          },
        });

        // Extract unique categories from API data
        const uniqueCategories = [
          ...new Set(res.data.map((food) => food.category)),
        ];

        setCategories(uniqueCategories);
      } catch (err) {
        console.error("Failed to fetch categories:", err.response?.data || err.message);
      }
    };

    fetchCategories();
  }, []);

  return (
    <div className="ml-6">
      <h3 className="text-xl">Find the best food</h3>

      <div className="my-5 flex gap-3 overflow-x-scroll scroll-smooth lg:overflow-x-hidden">
        {/* Default All button */}
        <button
          onClick={() => dispatch(setCategory("All"))}
          className={`px-3 py-2 bg-gray-200 font-bold rounded-lg hover:bg-green-500 hover:text-white ${
            selectedCategory === "All" && "bg-green-500 text-white"
          }`}
        >
          All
        </button>

        {/* Dynamic categories */}
        {categories.map((category, index) => (
          <button
            onClick={() => dispatch(setCategory(category))}
            key={index}
            className={`px-3 py-2 bg-gray-200 font-bold rounded-lg hover:bg-green-500 hover:text-white ${
              selectedCategory === category && "bg-green-500 text-white"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryMenu;

