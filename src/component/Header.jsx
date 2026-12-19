import { Link } from "react-router";

function Header({ user, onLogout }) {
  return (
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
                to="/new-article"
                className="text-sm text-gray-600 hover:text-gray-900"
              >
                New Article
              </Link>
              <Link
                to="/settings"
                className="text-sm text-gray-600 hover:text-gray-900"
              >
                Settings
              </Link>

              <Link
                to="/profile"
                className="text-sm text-gray-600 hover:text-gray-900"
              >
                <span>{user.username}</span>
              </Link>

              <button
                type="button"
                onClick={onLogout}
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
        </nav>
      </div>
    </header>
  );
}

export default Header;
