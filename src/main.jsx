/* eslint-disable react-refresh/only-export-components */
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { RouterProvider } from "react-router/dom";
import { createBrowserRouter } from "react-router";
import { StrictMode, lazy } from "react";
import AuthProvider from "./context/AuthProvider";
import ProtectedRoute from "./component/ProtectedRoute.jsx";

const ArticlesPage = lazy(() => import("./page/ArticlesPage.jsx"));
const ArticlePage = lazy(() => import("./page/ArticlePage.jsx"));
const SignUpPage = lazy(() => import("./page/SignUpPage.jsx"));
const SignInPage = lazy(() => import("./page/SignInPage.jsx"));
const ProfilePage = lazy(() => import("./page/ProfilePage.jsx"));
const SettingsPage = lazy(() => import("./page/SettingsPage.jsx"));

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "profile",
        element: (
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>
        ),
      },
      {
        path: "settings",
        element: (
          <ProtectedRoute>
            <SettingsPage />
          </ProtectedRoute>
        ),
      },
      {
        path: "sign-up",
        element: <SignUpPage />,
      },
      {
        path: "sign-in",
        element: <SignInPage />,
      },
      {
        index: true,
        element: <ArticlesPage />,
      },
      {
        path: "articles",
        element: <ArticlesPage />,
      },
      {
        path: "articles/:slug",
        element: <ArticlePage />,
      },
    ],
  },
]);
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
);
