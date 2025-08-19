import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout.jsx"; // ✅ correct path
import Landing from "../pages/LandingPage.jsx";
import Login from "../pages/LoginPage.jsx";
import Signup from "../pages/SignupPage.jsx";
import Dashboard from "../pages/Dashboard.jsx";
import ProtectedRoute from "../components/ProtectedRoute.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { path: "/", element: <Landing /> },
      { path: "/login", element: <Login /> },
      { path: "/signup", element: <Signup /> }, 

      // Protected routes
      {
        element: <ProtectedRoute />,  // wrapper for auth-only routes
        children: [
          { path: "/dashboard", element: <Dashboard /> },
        ],
      },
    ],
  },
]);

export default router;
