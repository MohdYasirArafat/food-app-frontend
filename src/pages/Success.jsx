import React, {useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { PropagateLoader } from "react-spinners";

const Success = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 3000);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      {loading ? (
        <PropagateLoader color="#36d7b7" />
      ) : (
        <div className="bg-green-700 w-1/2 flex justify-center items-center flex-col p-5 text-white shadow-lg shadow-black ">
          <h2 className="sm:text-3xl text-xl font-semibold mb-4 text-center ">Order Successful!</h2>
          <p>Your order has been successfully placed</p>
          <div className="sm:text-2xl text-xl font-semibold mt-4 text-black underline text-center">
          <Link className="text-center" to="/">Go Back Home</Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default Success;
