import { Link, Outlet } from "react-router";
import "./App.css";
import Loader from "./loaders/Loader";
import { Suspense, useContext } from "react";
import AuthContext from "./context/AuthContext";

function App() {
  const { user, logout } = useContext(AuthContext);
  return (
    <div className="min-h-screen bg-white text-gray-800">
      <header className="border-b border-gray-100">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4">
          <Link to="/articles" className="text-xl font-bold text-[#5cb85c]">
            Realworld Blog
          </Link>
          <nav className="flex items-center gap-4">
            <Link
              to="/articles"
              className="text-sm text-gray-600 hover:text-gray-900"
            >
              Home
            </Link>
            {user ? (
              <>
                <Link
                  to="/settings"
                  className="text-sm text-gray-600 hover:text-gray-900"
                >
                  Settings
                </Link>

                <Link
                  to="/profile"
                  className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900"
                >
                  {user.image && (
                    <img
                      src={user.image}
                      alt=""
                      className="h-8 w-8 rounded-full object-cover"
                    />
                  )}
                  <span>{user.username}</span>
                </Link>

                <button
                  type="button"
                  onClick={logout}
                  className="text-sm text-gray-600 hover:text-gray-900"
                >
                  Log Out
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/sign-up"
                  className="text-sm text-gray-600 hover:text-gray-900"
                >
                  Sign Up
                </Link>
                <Link
                  to="/sign-in"
                  className="text-sm text-gray-600 hover:text-gray-900"
                >
                  Sign In
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>
      <Suspense fallback={<Loader />}>
        <Outlet />
      </Suspense>
    </div>
  );
}

export default App;
