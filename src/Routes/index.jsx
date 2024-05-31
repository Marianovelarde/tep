import { createBrowserRouter } from "react-router-dom";
import PageHomeTeacher from "../Pages/teacher/PageHome";
import LayoutPublic from "../Layouts/LayoutPublic";
import NotFound from "../Pages/PageNotFound";
import PageLogin from "../Pages/PageLogin";
import PageRedirect from "../Pages/PageRedirect";
import PageHomeStudent from "../Pages/student/PageHome";
import LayoutStudents from "../Layouts/LayoutStudents";
 import PageAcademicManagement from "../Pages/teacher/PageAcademicManagement";
import PageContent from "../Pages/student/PageContent";
import PageActivities from "../Pages/student/PageActivities";
import PageStatistics from "../Pages/student/PageStatistics";
 import PageChat from '../components/chatWindow/Chat/ChatComponent'
import PageEditProfile from '../Pages/student/PageEditProfile'
import PageChatTeacher from "../Pages/PageChatTeacher";
import PageEditProfileTeacher from "../Pages/teacher/PageEditProfileTeacher";
import PageDetalleDeActividad from '../Pages/PageDetalleDeActividad'
import CompCardActivitiesStudent from "../Components/Cards/CompCardActivitiesStudent";
import CompCardGeneralStatistics from "../Components/Cards/CompCardGeneralStatistics";
import PageEvaluaciones from "../Pages/PageEvaluaciones";
import PageListaEstudiantes from '../Pages/PageListaEstudiantes'
import PageAcademicoInicio from "../Pages/PageAcademicoInicio";
import CompTableExercises from "../Components/Tables/CompTableExercises";
import ActividadesDeUnidad from "../Pages/teacher/ActividadesUnidad";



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
      },
      {
        path: "Chat",
        element:<PageChatTeacher/>
      },
      {
        path: "editProfile",
        element: <PageEditProfileTeacher/>
      },
      {
        path: "detalleActividad",
        element: <PageDetalleDeActividad/>
      },
      {
        path:'actividadesUnidad',
        element:<CompCardActivitiesStudent/>
      },
      {
        path: "generalStatistics",
        element:<CompCardGeneralStatistics/>
      },
      {
        path: "evaluaciones",
        element:<PageEvaluaciones/>
      },
      {
        path: "estudiantes",
        element:<PageListaEstudiantes/>
      },
      {
        path: "cursos",
        element:<PageAcademicoInicio/>
      },
      {
        path: "contenido",
        element:<CompTableExercises/>
      },
       {  path: "Activity",
        element: <ActividadesDeUnidad/>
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
      {
        path: "content",
        children: [
          {
            index: true,
            element: <PageContent />,
          },
          {
            path: "activities",
            element: <PageActivities/>
          }
        ]
      },
      {
        path: "statistics",
        element: <PageStatistics/>
      },
      {
        path:'chat',
        element: <PageChat />,
      },
      {
       path:'editProfile',
        element: <PageEditProfile/>,
      },
    ],
  },

]);
