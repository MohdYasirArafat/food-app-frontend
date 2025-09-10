import React, { useEffect, useState } from "react";
import FoodCard from "../Components/FoodCard"
import toast, { Toaster } from "react-hot-toast";
import { useSelector } from "react-redux";
import axios from "axios";
// import { useNavigate } from "react-router-dom";

const FoodItems = () => {
  const [apiData, setApiData] = useState([]);
  const category = useSelector((state) => state.category.category);
  const search = useSelector((state) => state.search.search);
// const navigate = useNavigate
  const handleToast = (name) => toast.success(`Added ${name}`);

  const token = localStorage.getItem("token");

useEffect(() => {
  const fetchData = async () => {
    try {
      const res = await axios.get("https://food-app-backend-50ms.onrender.com/api/items", {
        headers: {
          Authorization: token ? `Bearer ${token}` : "",
        },
      });
      console.log(" API Response:", res.data);
      setApiData(res.data);
    } catch (err) {
      console.error(" Failed to fetch food data:", err.response?.data || err.message);
    }
  };

  fetchData(); // call always
}, [token]);



  return (
    <>
      <Toaster position="top-center" reverseOrder={false} />

      <div className="flex flex-wrap gap-10 justify-center lg:justify-start mx-6 my-10">
        {apiData.filter((food) => {
          if (category === "All") {
            return food.name.toLowerCase().includes(search.toLowerCase());
          } else {
            return (
              category === food.category &&
              food.name.toLowerCase().includes(search.toLowerCase())
            );
          }
        }).map((food) => (
          <FoodCard
            key={food._id}
            id={food._id}
            name={food.name}
            price={food.price}
            desc={food.desc}
            rating={food.rating}
            // img={food.img}
            img={`https://food-app-backend-50ms.onrender.com${food.img}`}
            qty={food.qty}
            handleToast={handleToast}
          />
        ))}
      </div>
    </>
  );
};

export default FoodItems;



