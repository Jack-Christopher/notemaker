import { createBrowserRouter } from "react-router-dom";

import HomePage from "../pages/HomePage";
import NewNotePage from "../pages/Notes/NewNotePage";
import ShowNotes from "../pages/Notes/ShowNotesPage";
import EditNotePage from "../pages/Notes/EditNotePage";
import ShowTagsPages from "../pages/Tags/ShowTagsPages";
import CreateTagPage from "../pages/Tags/NewTagPage";
import NewTagPage from "../pages/Tags/NewTagPage";
import EditTagPage from "../pages/Tags/EditTagPage";

const BrowserRouter = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
  },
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
  {
    path: "*",
    element: <div>404 Not Found</div>,
  },
]);

export default BrowserRouter;
