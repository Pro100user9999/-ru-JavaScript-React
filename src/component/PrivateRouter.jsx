import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import Loader from "../loaders/Loader";
import { Navigate, Outlet } from "react-router";

function PrivateRouter() {
  const { user, isAuthLoading } = useContext(UserContext);

  if (isAuthLoading) {
    return <Loader />;
  }

  if (!user) {
    return <Navigate to="/sign-in" replace />;
  }

  return <Outlet />;
}

export default PrivateRouter;
