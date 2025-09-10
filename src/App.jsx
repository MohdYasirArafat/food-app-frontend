import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Success from "./pages/Success";
import ErrorPage from "./pages/ErrorPage";

import ProtectedRoute from "./Components/ProtectedRoute";
import AuthProtectedRoute from "./Components/AuthProtectedRoute";

import SignUp from "./Components/SignUp";
import Login from "./Components/Login";

import Dashboard from "./AdminComponents/Dashboard";
import Read from "./AdminComponents/Read";
import Create from "./AdminComponents/Create";
import Update from "./AdminComponents/Update";


//import new pages
import CheckoutPage from "./pages/CheckoutPage";
import PaymentPage from "./pages/PaymentPage";
import AdminOrders from "./pages/AdminOrders";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />

        {/* Checkout / Payment flow */}
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/payment" element={<PaymentPage />} />
        <Route path="/success" element={<ProtectedRoute element={<Success />} />} />

        {/* Normal user routes */}
        <Route element={<AuthProtectedRoute />}>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
        </Route>

        {/* Admin routes */}
        <Route element={<AuthProtectedRoute role="Admin" />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/create" element={<Create />} />
          <Route path="/read" element={<Read />} />
          <Route path="/update/:id" element={<Update />} />
          <Route path="/adminorders" element={<AdminOrders />} /> 
        </Route>

        {/* 404 Page */}
        <Route path="/*" element={<ErrorPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
