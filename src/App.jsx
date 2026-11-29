import { Link, Outlet } from "react-router";
import "./App.css";
import { Suspense } from "react";
import Loader from "./loaders/Loader";

function App() {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      <header className="border-b border-gray-100">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4">
          <Link to="/articles" className="text-xl font-bold text-[#5cb85c]">
            Realworld Blog
          </Link>
          <nav>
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
        <Outlet />
      </Suspense>
    </div>
  );
}

export default App;
