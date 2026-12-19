import { Outlet } from "react-router";
import "./App.css";
import { Suspense, useState, useEffect } from "react";
import Loader from "./loaders/Loader";
import { UserContext } from "./context/UserContext";
import { getRestoreUser } from "./service/Authentification";
import Header from "./component/Header";

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      return;
    }

    async function restoreUser() {
      await getRestoreUser(token, setUser);
    }
    restoreUser();
  }, []);

  function logout() {
    localStorage.removeItem("token");
    setUser(null);
  }

  return (
    <UserContext.Provider value={{ user, setUser }}>
      <div className="min-h-screen bg-white text-gray-800">
        <Header user={user} onLogout={logout} />
        <main>
          <Suspense fallback={<Loader />}>
            <Outlet />
          </Suspense>
        </main>
      </div>
    </UserContext.Provider>
  );
}

export default App;
