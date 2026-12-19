/* eslint-disable react-refresh/only-export-components */
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { RouterProvider } from "react-router/dom";
import { createBrowserRouter } from "react-router";
import { StrictMode, lazy } from "react";
import PrivateRouter from "./component/PrivateRouter.jsx";

const ArticlesPage = lazy(() => import("./page/ArticlesPage.jsx"));
const ArticlePage = lazy(() => import("./page/ArticlePage.jsx"));
const SignUpPage = lazy(() => import("./page/SignUpPage.jsx"));
const SignInPage = lazy(() => import("./page/SignInPage.jsx"));
const SettingsPage = lazy(() => import("./page/SettingsPage.jsx"));
const ProfilePage = lazy(() => import("./page/ProfilePage.jsx"));
const NewArticlePage = lazy(() => import("./page/NewArticlePage.jsx"));
const ArticleEditingPage = lazy(() => import("./page/ArticleEditingPage.jsx"));
const NotFound = lazy(() => import("./page/NotFound.jsx"));

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <ArticlesPage />,
      },
      {
        path: "/sign-in",
        element: <SignInPage />,
      },
      {
        path: "/sign-up",
        element: <SignUpPage />,
      },
      {
        element: <PrivateRouter />,
        children: [
          {
            path: "/new-article",
            element: <NewArticlePage />,
          },
          {
            path: "/articles/:slug/edit",
            element: <ArticleEditingPage />,
          },
          {
            path: "/profile",
            element: <ProfilePage />,
          },
          {
            path: "/settings",
            element: <SettingsPage />,
          },
        ],
      },
      {
        path: "articles",
        element: <ArticlesPage />,
      },
      {
        path: "articles/:slug",
        element: <ArticlePage />,
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
