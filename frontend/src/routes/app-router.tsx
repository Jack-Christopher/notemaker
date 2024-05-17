import { createBrowserRouter } from "react-router-dom";

import HomePage from "../pages/HomePage";
import LoginPage from "../pages/Auth/LoginPage";
import NewNotePage from "../pages/Notes/NewNotePage";
import ShowNotes from "../pages/Notes/ShowNotesPage";
import EditNotePage from "../pages/Notes/EditNotePage";
import ShowTagsPages from "../pages/Tags/ShowTagsPages";
import NewTagPage from "../pages/Tags/NewTagPage";
import EditTagPage from "../pages/Tags/EditTagPage";
import ProtectedRoute from "./ProtectedRoute";
import RegisterPage from "../pages/Auth/RegisterPage";
import NotFoundPage from "../pages/NotFoundPage";


const BrowserRouter = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/register",
    element: <RegisterPage />,
  },
  {
    path: "/",
    element: <ProtectedRoute />,
    children: [
      {
        path: "/notes",
        element: <ProtectedRoute />,
        children: [
          {
            path: "/notes",
            element: <ShowNotes />,
          },
          {
            path: "/notes/create",
            element: <NewNotePage />,
          },
          {
            path: "/notes/edit/:id",
            element: <EditNotePage />,
          },
        ],
      },
      {
        path: "/tags",
        // element: <ShowTagsPages />,
        element: <ProtectedRoute />,
        children: [
          {
            path: "/tags",
            element: <ShowTagsPages />,
          },
          {
            path: "/tags/create",
            element: <NewTagPage />,
          },
          {
            path: "/tags/edit/:id",
            element: <EditTagPage />,
          },
        ],
      },
      {
        path: "*",
        element: <NotFoundPage />,
      },
    ],
  },
]);

export default BrowserRouter;
