import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import { Navigate } from "react-router";

function ProfilePage() {
  const { user } = useContext(UserContext);

  if (!user) {
    return <Navigate to="/sign-in" replace />;
  }

  return (
    <>
      {user.image && (
        <img
          src={user.image}
          alt={`Avatar of ${user.username}`}
          className="h-24 w-24 rounded-full object-cover"
        />
      )}

      <h1>{user.username}</h1>

      <p>{user.email}</p>

      {user.bio && <p>{user.bio}</p>}
    </>
  );
}

export default ProfilePage;
