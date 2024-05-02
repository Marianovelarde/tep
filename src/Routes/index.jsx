import { createBrowserRouter } from "react-router-dom";
import PageHome from "../Pages/PageHome";
import LayoutPublic from "../Layouts/LayoutPublic";
import NotFound from "../Pages/PageNotFound";
import PageLogin from "../Pages/PageLogin";
import PageRedirect from "../Pages/PageRedirect";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <PageRedirect />,
  },
  {
    path: "/login",
    element: <PageLogin />,
  },
  {
    path: "/home",
    element: <LayoutPublic />,
    errorElement: <NotFound />,
    children: [
      {
        index: true,
        element: <PageHome />,
      },
    ],
  },
]);
