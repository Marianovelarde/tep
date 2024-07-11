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
import PageEditProfile from "../Pages/student/PageEditProfile";
import PageChatTeacher from "../Pages/PageChatTeacher";
import PageEditProfileTeacher from "../Pages/teacher/PageEditProfileTeacher";
import DetailActivityPage from "../Pages/PageDetalleDeActividad";
import CompCardActivitiesStudent from "../Components/Cards/CompCardActivitiesStudent";
import CompCardGeneralStatistics from "../Components/Cards/CompCardGeneralStatistics";
import PageEvaluaciones from "../Pages/PageEvaluaciones";
import PageListaEstudiantes from "../Pages/PageListaEstudiantes";
import PageAcademicoInicio from "../Pages/PageAcademicoInicio";
import CompTableExercises from "../Components/Tables/CompTableExercises";
import PageChatWindow from "../Pages/student/PageChatWindow";

// ?------------------------------------ Unidades para la sidebar de profesores

import Unit1 from "../Pages/teacher/Unit1";
import Unit2 from "../Pages/teacher/Unit2";
import Unit3 from "../Pages/teacher/Unit3";
import Unit4 from "../Pages/teacher/Unit4";
import Unit5 from "../Pages/teacher/Unit5";
import Unit6 from "../Pages/teacher/Unit6";
import Unit7 from "../Pages/teacher/Unit7";

// ?------------------------------------ Paginas de unidad 1

import Page80 from "../Components/Libros/Libro-01/Unit-1/Page80";
import Page85 from "../Components/Libros/Libro-01/Unit-1/Page85";
import Page82 from "../Components/Libros/Libro-01/Unit-1/Page82";

// ?------------------------------------ Paginas de unidad 2

import Page9 from "../Components/Libros/Libro-01/Unit-2/Page9";
import Page12 from "../Components/Libros/Libro-01/Unit-2/Page12";
import Page13 from "../Components/Libros/Libro-01/Unit-2/Page13";
import Page14 from "../Components/Libros/Libro-01/Unit-2/Page14";
import Page15 from "../Components/Libros/Libro-01/Unit-2/Page15";
import Page86 from "../Components/Libros/Libro-01/Unit-2/Page86";
import Page87 from "../Components/Libros/Libro-01/Unit-2/Page87";

// ?------------------------------------ Paginas de unidad 3

import Page16 from "../Components/Libros/Libro-01/Unit-3/Page16";
import Page17 from "../Components/Libros/Libro-01/Unit-3/Page17";
import Page18 from "../Components/Libros/Libro-01/Unit-3/Page18";
import Page93 from "../Components/Libros/Libro-01/Unit-3/Page93";
import Page94 from "../Components/Libros/Libro-01/Unit-3/Page94";
import Page96 from "../Components/Libros/Libro-01/Unit-3/Page96";
import Page98 from "../Components/Libros/Libro-01/Unit-3/Page98";

// ?------------------------------------ Paginas de unidad 4

import Page22 from "../Components/Libros/Libro-01/Unit-4/Page22";
import Page23 from "../Components/Libros/Libro-01/Unit-4/Page23";
import Page24 from "../Components/Libros/Libro-01/Unit-4/Page24";
import Page99 from "../Components/Libros/Libro-01/Unit-4/Page99";
import Page100 from "../Components/Libros/Libro-01/Unit-4/Page100";
import Page101 from "../Components/Libros/Libro-01/Unit-4/Page101";
import Page102 from "../Components/Libros/Libro-01/Unit-4/Page102";
import Page104 from "../Components/Libros/Libro-01/Unit-4/Page104";
import Page106 from "../Components/Libros/Libro-01/Unit-4/Page106";
import Page107 from "../Components/Libros/Libro-01/Unit-4/Page107";
import Page108 from "../Components/Libros/Libro-01/Unit-4/Page108";
import Page109 from "../Components/Libros/Libro-01/Unit-4/Page109";
import Page110 from "../Components/Libros/Libro-01/Unit-4/Page110";
import Page111 from "../Components/Libros/Libro-01/Unit-4/Page111";
import Page112 from "../Components/Libros/Libro-01/Unit-4/Page112";
import Page113 from "../Components/Libros/Libro-01/Unit-4/Page113";

// ?------------------------------------ Paginas de unidad 5

import Page34 from "../Components/Libros/Libro-01/Unit-5/Page34";
import Page114 from "../Components/Libros/Libro-01/Unit-5/Page114";
import Page115 from "../Components/Libros/Libro-01/Unit-5/Page115";
import Page116 from "../Components/Libros/Libro-01/Unit-5/Page116";
import Page117 from "../Components/Libros/Libro-01/Unit-5/Page117";
import Page118 from "../Components/Libros/Libro-01/Unit-5/Page118";
import Page119 from "../Components/Libros/Libro-01/Unit-5/Page119";
import Page120 from "../Components/Libros/Libro-01/Unit-5/Page120";
import Page121 from "../Components/Libros/Libro-01/Unit-5/Page121";
import Page122 from "../Components/Libros/Libro-01/Unit-5/Page122";

// ?------------------------------------ Paginas de unidad 6

import Page40 from "../Components/Libros/Libro-01/Unit-6/Page40";
import Page123 from "../Components/Libros/Libro-01/Unit-6/Page123";
import Page124 from "../Components/Libros/Libro-01/Unit-6/Page124";
import Page125 from "../Components/Libros/Libro-01/Unit-6/Page125";
import Page126 from "../Components/Libros/Libro-01/Unit-6/Page126";
import Page127 from "../Components/Libros/Libro-01/Unit-6/Page127";
import Page128 from "../Components/Libros/Libro-01/Unit-6/Page128";
import Page129 from "../Components/Libros/Libro-01/Unit-6/Page129";
import Page130 from "../Components/Libros/Libro-01/Unit-6/Page130";
import Page131 from "../Components/Libros/Libro-01/Unit-6/Page131";

//import Libro1
import { PageLibro } from "../Pages/PageLibro";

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
    path: "/book",
    children: [
      {
        path: "unit1",
        children: [
          {
            path: "page1",
            element: <PageLibro Page={Page80} />,
          },
          {
            path: "page2",
            element: <PageLibro Page={Page80} />,
          },
          {
            path: "page3",
            element: <PageLibro Page={Page80} />,
          },
          {
            path: "page4",
            element: <PageLibro Page={Page80} />,
          },
          {
            path: "page5",
            element: <PageLibro Page={Page80} />,
          },
          {
            path: "page6",
            element: <PageLibro Page={Page82} />,
          },
          {
            path: "page7",
            element: <PageLibro Page={Page80} />,
          },
          {
            path: "page8",
            element: <PageLibro Page={Page80} />,
          },
          {
            path: "page9",
            element: <PageLibro Page={Page85} />,
          },
          {
            path: "page10",
            element: <PageLibro Page={Page80} />,
          },
        ],
      },

      {
        path: "unit2",
        children: [
          {
            path: "page1",
            element: <PageLibro Page={Page9} />,
          },
          {
            path: "page2",
            element: <PageLibro Page={Page9} />,
          },
          {
            path: "page3",
            element: <PageLibro Page={Page86} />,
          },
          {
            path: "page4",
            element: <PageLibro Page={Page87} />,
          },
          {
            path: "page5",
            element: <PageLibro Page={Page87} />,
          },
          {
            path: "page6",
            element: <PageLibro Page={Page12} />,
          },
          {
            path: "page7",
            element: <PageLibro Page={Page12} />,
          },
          {
            path: "page8",
            element: <PageLibro Page={Page13} />,
          },
          {
            path: "page9",
            element: <PageLibro Page={Page14} />,
          },
          {
            path: "page10",
            element: <PageLibro Page={Page15} />,
          },
          {
            path: "page10",
            element: <PageLibro Page={Page15} />,
          },
        ],
      },
      {
        path: "unit3",
        children: [
          {
            path: "page1",
            element: <PageLibro Page={Page16} />,
          },
          {
            path: "page2",
            element: <PageLibro Page={Page16} />,
          },
          {
            path: "page3",
            element: <PageLibro Page={Page17} />,
          },
          {
            path: "page4",
            element: <PageLibro Page={Page18} />,
          },
          {
            path: "page5",
            element: <PageLibro Page={Page93} />,
          },
          {
            path: "page6",
            element: <PageLibro Page={Page94} />,
          },
          {
            path: "page7",
            element: <PageLibro Page={Page94} />,
          },
          {
            path: "page8",
            element: <PageLibro Page={Page96} />,
          },
          {
            path: "page9",
            element: <PageLibro Page={Page96} />,
          },
          {
            path: "page10",
            element: <PageLibro Page={Page98} />,
          },
        ],
      },
      {
        path: "unit4",
        children: [
          {
            path: "page1",
            element: <PageLibro Page={Page22} />,
          },
          {
            path: "page2",
            element: <PageLibro Page={Page99} />,
          },
          {
            path: "page3",
            element: <PageLibro Page={Page23} />,
          },
          {
            path: "page4",
            element: <PageLibro Page={Page24} />,
          },
          {
            path: "page5",
            element: <PageLibro Page={Page100} />,
          },
          {
            path: "page6",
            element: <PageLibro Page={Page101} />,
          },
          {
            path: "page7",
            element: <PageLibro Page={Page102} />,
          },
          {
            path: "page8",
            element: <PageLibro Page={Page102} />,
          },
          {
            path: "page9",
            element: <PageLibro Page={Page104} />,
          },
          {
            path: "page10",
            element: <PageLibro Page={Page106} />,
          },
          {
            path: "page11",
            element: <PageLibro Page={Page107} />,
          },
          {
            path: "page12",
            element: <PageLibro Page={Page108} />,
          },
          {
            path: "page13",
            element: <PageLibro Page={Page109} />,
          },
          {
            path: "page14",
            element: <PageLibro Page={Page110} />,
          },
          {
            path: "page15",
            element: <PageLibro Page={Page111} />,
          },
          {
            path: "page16",
            element: <PageLibro Page={Page112} />,
          },
          {
            path: "page17",
            element: <PageLibro Page={Page113} />,
          },
        ],
      },

      {
        path: "unit5",
        children: [
          {
            path: "page1",
            element: <PageLibro Page={Page34} />,
          },
          {
            path: "page2",
            element: <PageLibro Page={Page114} />,
          },
          {
            path: "page3",
            element: <PageLibro Page={Page115} />,
          },
          {
            path: "page4",
            element: <PageLibro Page={Page116} />,
          },
          {
            path: "page5",
            element: <PageLibro Page={Page117} />,
          },
          {
            path: "page6",
            element: <PageLibro Page={Page118} />,
          },
          {
            path: "page7",
            element: <PageLibro Page={Page119} />,
          },
          {
            path: "page8",
            element: <PageLibro Page={Page120} />,
          },
          {
            path: "page9",
            element: <PageLibro Page={Page121} />,
          },
          {
            path: "page10",
            element: <PageLibro Page={Page122} />,
          },
        ],
      },

      {
        path: "unit6",
        children: [
          {
            path: "page1",
            element: <PageLibro Page={Page40} />,
          },
          {
            path: "page2",
            element: <PageLibro Page={Page123} />,
          },
          {
            path: "page3",
            element: <PageLibro Page={Page124} />,
          },
          {
            path: "page4",
            element: <PageLibro Page={Page125} />,
          },
          {
            path: "page5",
            element: <PageLibro Page={Page126} />,
          },
          {
            path: "page6",
            element: <PageLibro Page={Page127} />,
          },
          {
            path: "page7",
            element: <PageLibro Page={Page128} />,
          },
          {
            path: "page8",
            element: <PageLibro Page={Page129} />,
          },
          {
            path: "page9",
            element: <PageLibro Page={Page130} />,
          },
          {
            path: "page10",
            element: <PageLibro Page={Page131} />,
          },
        ],
      },
    ],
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
        element: <PageAcademicManagement />,
      },
      {
        path: "Chat",
        element: <PageChatTeacher />,
      },
      {
        path: "editProfile",
        element: <PageEditProfileTeacher />,
      },
      {
        path: "detalleActividad",
        element: <DetailActivityPage />,
      },
      {
        path: "generalStatistics",
        element: <CompCardGeneralStatistics />,
      },
      {
        path: "evaluaciones",
        element: <PageEvaluaciones />,
      },
      {
        path: "estudiantes",
        element: <PageListaEstudiantes />,
      },
      {
        path: "cursos",
        element: <PageAcademicoInicio />,
      },
      {
        path: "contenido",
        element: <CompTableExercises />,
      },
      { path: "unit1", element: <Unit1 /> },
      { path: "unit2", element: <Unit2 /> },
      { path: "unit3", element: <Unit3 /> },
      { path: "unit4", element: <Unit4 /> },
      { path: "unit5", element: <Unit5 /> },
      { path: "unit6", element: <Unit6 /> },
      { path: "unit7", element: <Unit7 /> },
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
            element: <PageActivities />,
          },
        ],
      },
      {
        path: "statistics",
        element: <PageStatistics />,
      },
      {
        path: "chat",
        element: <PageChatWindow />,
      },
      {
        path: "editProfile",
        element: <PageEditProfile />,
      },
    ],
  },
]);
