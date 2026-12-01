import { useContext } from "react";
import { Navigate } from "react-router";
import AuthContext from "../context/AuthContext";
import Loader from "../loaders/Loader";

function ProtectedRoute({ children }) {
  const { user, isAuthLoading } = useContext(AuthContext);

  if (isAuthLoading) {
    return <Loader />;
  }
  if (!user) {
    return <Navigate to="/sign-in" replace />;
  }
  return children;
}

export default ProtectedRoute;
