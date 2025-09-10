import { Navigate, Outlet } from "react-router-dom";

// AuthProtectedRoute.jsx
export default function AuthProtectedRoute({ role }) {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (role && user.userType !== role) { // <-- change here
    return <Navigate to="/home" replace />;
  }

  return <Outlet />;
}

