import { createBrowserRouter } from "react-router-dom";
import PageHome from "../Pages/PageHome";
import LayoutPublic from "../Layouts/LayoutPublic";
import NotFound from "../Pages/PageNotFound";
import PageLogin from "../Pages/PageLogin";
import PageRedirect from "../Pages/PageRedirect";
import PageHomeStudent from "../Pages/PageHomeStudent";
import LayoutStudents from "../Layouts/LayoutStudents";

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
  {
    path: "/homeStudent",
    element: <LayoutStudents />,
    errorElement: <NotFound />,
    children: [
      {
        index: true,
        element: <PageHomeStudent />,
      },
    ],
  }

]);
