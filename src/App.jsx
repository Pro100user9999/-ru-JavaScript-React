import { Link, Outlet } from "react-router";
import "./App.css";
import { Suspense, useState, useEffect } from "react";
import Loader from "./loaders/Loader";
import { UserContext } from "./context/UserContext";

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      return;
    }

    async function restoreUser() {
      const response = await fetch("https://realworld.habsida.net/api/user", {
        method: "GET",
        headers: {
          Authorization: `Token ${token}`,
        },
      });
      const result = await response.json();
      if (!response.ok) {
        return;
      }
      setUser(result.user);
    }
    restoreUser();
  }, []);

  function logout() {
    localStorage.removeItem("token");
    setUser(null);
  }

  return (
    <div className="min-h-screen bg-white text-gray-800">
      <header className="border-b border-gray-100">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4">
          <Link to="/articles" className="text-xl font-bold text-[#5cb85c]">
            Realworld Blog
          </Link>
          <nav className="flex items-center gap-4">
            {user ? (
              <>
                <Link
                  to="/new-article"
                  className="text-sm text-gray-600 hover:text-gray-900"
                >
                  New Article
                </Link>
                <Link
                  to="/profile"
                  className="text-sm text-gray-600 hover:text-gray-900"
                >
                  <span>{user.username}</span>
                </Link>
                <button
                  type="button"
                  onClick={logout}
                  className="text-sm text-gray-600 hover:text-gray-900"
                >
                  Log Out
                </button>
                <Link
                  to="/settings"
                  className="text-sm text-gray-600 hover:text-gray-900"
                >
                  Settings
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/sign-up"
                  className="text-sm text-gray-600 hover:text-gray-900"
                >
                  Sign-up
                </Link>
                <Link
                  to="/sign-in"
                  className="text-sm text-gray-600 hover:text-gray-900"
                >
                  Sign-in
                </Link>
              </>
            )}
            <Link
              to="/articles"
              className="text-sm text-gray-600 hover:text-gray-900"
            >
              Home
            </Link>
          </nav>
        </div>
      </header>
      <Suspense fallback={<Loader />}>
        <UserContext.Provider value={{ user, setUser }}>
          <Outlet />
        </UserContext.Provider>
      </Suspense>
    </div>
  );
}

export default App;
