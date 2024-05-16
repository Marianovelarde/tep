import { createBrowserRouter } from "react-router-dom";
import PageHomeTeacher from "../Pages/teacher/PageHome";
import LayoutPublic from "../Layouts/LayoutPublic";
import NotFound from "../Pages/PageNotFound";
import PageLogin from "../Pages/PageLogin";
import PageRedirect from "../Pages/PageRedirect";
import PageHomeStudent from "../Pages/student/PageHome";
import LayoutStudents from "../Layouts/LayoutStudents";
import PageAcademicManagement from "../Pages/teacher/PageAcademicManagement";
 import PageChat from "../Pages/student/PageChatWindow";
import PageEditProfile from "../Pages/student/PageEditProfile";
 //import PageChat from "../Pages/pageChat";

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
    path: "/homeTeacher",
    element: <LayoutPublic />,
    errorElement: <NotFound />,
    children: [
      {
        index: true,
        element: <PageHomeTeacher />,
      },
      {
        path: "academicManagement",
        element: <PageAcademicManagement/>
      }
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
  },
  {
    path: "/homeStudent/chat",
    element: <LayoutStudents />,
    errorElement: <NotFound />,
    children:[
      {
        index: true,
        element: <PageChat />,
      },
    ]
  },
  {
    path: "/homeStudent/editProfile",
    //  element: <LayoutStudents />,
    errorElement: <NotFound />,
    children:[
      {
        index: true,
        element: <PageEditProfile/>,
      },
    ]
  },

]);
