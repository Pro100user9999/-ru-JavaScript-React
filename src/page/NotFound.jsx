// NotFound.jsx

import { Link } from "react-router";

function NotFound() {
  return (
    <div className="text-center">
      <h1 className="text-2xl font-bold">404 - Page Not Found</h1>
      <p className="font-bold italic">
        The page you are looking for does not exist.
      </p>
      <img
        src="/public/rip.jpg"
        alt="No illustration is available for this 404 page"
        className="block mx-auto w-64"
      />
      <Link
        to="/"
        className="mt-4 inline-block rounded-lg border px-3 py-2 text-2xl font-bold"
      >
        Go Home
      </Link>
    </div>
  );
}

export default NotFound;
