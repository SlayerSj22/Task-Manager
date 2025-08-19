import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

export default function ProtectedRoute() {
  const { isAuthenticated, loading } = useSelector((state) => state.user);

  if (loading) return <div>Loading...</div>;  // Wait before deciding

  return isAuthenticated ? <Outlet /> : <Navigate to="/" replace />;
}
