import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import { Navigate, Outlet } from "react-router";
import Loader from "../loaders/Loader";

function PrivateRouter() {
  const { user, isAuthLoading } = useContext(UserContext);

  if (isAuthLoading) {
    return <Loader />;
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  return <Outlet />;
}

export default PrivateRouter;
