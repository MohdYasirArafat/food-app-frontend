import Navbar from "../Components/Navbar";
import CategoryMenu from "../Components/CategoryMenu";
import FoodItems from "../Components/FoodItems";
import { useEffect, useState } from "react";
import Cart from "../Components/Cart";
import Footer from "../Components/Footer";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Home = () => {
  const navigate = useNavigate();
  const userName = JSON.parse(localStorage.getItem("user"));
  const [items, setItems] = useState([]);

  //Fetch food items from backend
  useEffect(() => {
    const fetchItems = async () => {
      try {
        const { data } = await axios.get("https://food-app-backend-50ms.onrender.com/api/items", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        console.log("Fetched items:", data);
        setItems(data);
      } catch (error) {
        console.error("Error fetching items in Home.jsx:", error);
      }
    };

    fetchItems();
  }, []);

  // 🔹 Logout
  const handleLogout = () => {
  localStorage.removeItem("token");  // remove token
  localStorage.removeItem("user");   // remove user
  localStorage.removeItem("userType");   // remove user
  navigate("/login");                // redirect to login
};


  return (
    <>
      <div className="min-h-screen px-4 py-3 bg-slate-200">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 md:gap-0">
          {/* App Name */}
          <h2 className="text-xl font-bold text-green-600">FlavoroApp</h2>

          {/* Welcome Text */}
          <p className="text-lg font-semibold text-green-600">
            Welcome - {userName?.name}
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
            <button className="bg-red-600 text-white font-medium px-5 py-2.5 rounded-md hover:bg-red-700 active:scale-95 transition duration-300 w-full sm:w-auto">
              <Link className="nav-link" to="/dashboard">
                Admin
              </Link>
            </button>

            <button
              onClick={handleLogout}
              className="bg-red-600 text-white font-medium px-5 py-2.5 rounded-md hover:bg-red-700 active:scale-95 transition duration-300 w-full sm:w-auto"
              type="button"
            >
              Logout
            </button>
          </div>
        </div>

        <hr className="mt-4" />

        {/* Components */}
        <Navbar />
        <CategoryMenu />
        <FoodItems />
        <Cart />
      </div>

      <Footer />
    </>
  );
};

export default Home;
