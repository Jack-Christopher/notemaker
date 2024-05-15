import { RouterProvider } from "react-router-dom";
import BrowserRouter from "./routes/app-router";

const App = () => {
  return <RouterProvider router={BrowserRouter} />;
};

export default App;
