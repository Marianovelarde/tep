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
import Unit8 from "../Pages/teacher/Unit8";
import Unit9 from "../Pages/teacher/Unit9";
import Unit10 from "../Pages/teacher/Unit10";
import Unit11 from "../Pages/teacher/Unit11";

// ?------------------------------------ Paginas de unidad 1

import Page0 from "../Components/Libros/Libro-01/Unit-1/Page0";
import Page1 from "../Components/Libros/Libro-01/Unit-1/Page1";
import Page2 from "../Components/Libros/Libro-01/Unit-1/Page2";
import Page3 from "../Components/Libros/Libro-01/Unit-1/Page3";
import Page4 from "../Components/Libros/Libro-01/Unit-1/Page4";
import Page5 from "../Components/Libros/Libro-01/Unit-1/Page5";
import Page8 from "../Components/Libros/Libro-01/Unit-1/Page8";
import Page80 from "../Components/Libros/Libro-01/Unit-1/Page80";
import Page82 from "../Components/Libros/Libro-01/Unit-1/Page82";
import Page83 from "../Components/Libros/Libro-01/Unit-1/Page82";
import Page85 from "../Components/Libros/Libro-01/Unit-1/Page85";

// ?------------------------------------ Paginas de unidad 2

import Page9 from "../Components/Libros/Libro-01/Unit-2/Page9";
import Page11 from "../Components/Libros/Libro-01/Unit-2/Page11";
import Page12 from "../Components/Libros/Libro-01/Unit-2/Page12";
import Page13 from "../Components/Libros/Libro-01/Unit-2/Page13";
import Page14 from "../Components/Libros/Libro-01/Unit-2/Page14";
import Page15 from "../Components/Libros/Libro-01/Unit-2/Page15";
import Page86 from "../Components/Libros/Libro-01/Unit-2/Page86";
import Page87 from "../Components/Libros/Libro-01/Unit-2/Page87";
import Page88 from "../Components/Libros/Libro-01/Unit-2/Page88";
import Page91 from "../Components/Libros/Libro-01/Unit-2/Page91";

// ?------------------------------------ Paginas de unidad 3

import Page16 from "../Components/Libros/Libro-01/Unit-3/Page16";
import Page17 from "../Components/Libros/Libro-01/Unit-3/Page17";
import Page18 from "../Components/Libros/Libro-01/Unit-3/Page18";
import Page19 from "../Components/Libros/Libro-01/Unit-3/Page19";
import Page92 from "../Components/Libros/Libro-01/Unit-3/Page92";
import Page93 from "../Components/Libros/Libro-01/Unit-3/Page93";
import Page94 from "../Components/Libros/Libro-01/Unit-3/Page94";
import Page95 from "../Components/Libros/Libro-01/Unit-3/Page95";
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

// ?------------------------------------ Paginas de unidad 7

import Page46 from "../Components/Libros/Libro-01/Unit-7/Page46";
import Page48 from "../Components/Libros/Libro-01/Unit-7/Page48";
import Page49 from "../Components/Libros/Libro-01/Unit-7/Page49";
import Page50 from "../Components/Libros/Libro-01/Unit-7/Page50";
import Page132 from "../Components/Libros/Libro-01/Unit-7/Page132";
import Page133 from "../Components/Libros/Libro-01/Unit-7/Page133";
import Page134 from "../Components/Libros/Libro-01/Unit-7/Page134";
import Page142 from "../Components/Libros/Libro-01/Unit-7/Page142";
import Page143 from "../Components/Libros/Libro-01/Unit-7/Page143";
import Page144 from "../Components/Libros/Libro-01/Unit-7/Page144";
import Page145 from "../Components/Libros/Libro-01/Unit-7/Page145";
import Page146 from "../Components/Libros/Libro-01/Unit-7/Page146";

// ?------------------------------------ Paginas de unidad 8

import Page51 from "../Components/Libros/Libro-01/Unit-8/Page51";
import Page52 from "../Components/Libros/Libro-01/Unit-8/Page52";
import Page53 from "../Components/Libros/Libro-01/Unit-8/Page53";
import Page54 from "../Components/Libros/Libro-01/Unit-8/Page54";
import Page55 from "../Components/Libros/Libro-01/Unit-8/Page55";
import Page57 from "../Components/Libros/Libro-01/Unit-8/Page57";
import Page136 from "../Components/Libros/Libro-01/Unit-8/Page136";
import Page137 from "../Components/Libros/Libro-01/Unit-8/Page137";
import Page138 from "../Components/Libros/Libro-01/Unit-8/Page138";
import Page139 from "../Components/Libros/Libro-01/Unit-8/Page139";
import Page140 from "../Components/Libros/Libro-01/Unit-8/Page140";
import Page141 from "../Components/Libros/Libro-01/Unit-8/Page141";

// ?------------------------------------ Paginas de unidad 9

import Page58 from "../Components/Libros/Libro-01/Unit-9/Page58";
import Page59 from "../Components/Libros/Libro-01/Unit-9/Page59";
import Page60 from "../Components/Libros/Libro-01/Unit-9/Page60";
import Page147 from "../Components/Libros/Libro-01/Unit-9/Page147";
import Page148 from "../Components/Libros/Libro-01/Unit-9/Page148";
import Page149 from "../Components/Libros/Libro-01/Unit-9/Page149";

// ?------------------------------------ Paginas de unidad 10

import Page62 from "../Components/Libros/Libro-01/Unit-10/Page62";
import Page63 from "../Components/Libros/Libro-01/Unit-10/Page63";
import Page64 from "../Components/Libros/Libro-01/Unit-10/Page64";
import Page65 from "../Components/Libros/Libro-01/Unit-10/Page65";
import Page150 from "../Components/Libros/Libro-01/Unit-10/Page150";
import Page151 from "../Components/Libros/Libro-01/Unit-10/Page151";
import Page152 from "../Components/Libros/Libro-01/Unit-10/Page152";
import Page153 from "../Components/Libros/Libro-01/Unit-10/Page153";

// ?------------------------------------ Paginas de unidad 11

import Page66 from "../Components/Libros/Libro-01/Unit-11/Page66";
import Page67 from "../Components/Libros/Libro-01/Unit-11/Page67";
import Page68 from "../Components/Libros/Libro-01/Unit-11/Page68";
import Page69 from "../Components/Libros/Libro-01/Unit-11/Page69";
import Page70 from "../Components/Libros/Libro-01/Unit-11/Page70";
import Page71 from "../Components/Libros/Libro-01/Unit-11/Page71";
import Page154 from "../Components/Libros/Libro-01/Unit-11/Page154";
import Page155 from "../Components/Libros/Libro-01/Unit-11/Page155";
import Page156 from "../Components/Libros/Libro-01/Unit-11/Page156";
import Page158 from "../Components/Libros/Libro-01/Unit-11/Page158";

//import Libro1
import { PageLibro } from "../Pages/PageLibro";

// import A2 book
import A2RouteHandler from '../Components/Libros/Libro-02/Routes/A2RouteHandler'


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
        // A2 book route handler
        path:'A2/:unit/:page',
        element: <A2RouteHandler />
      },
      {
        path: "unit1",
        children: [
          {
            path: "page0",
            element: <PageLibro Page={Page0} />,
          },
          {
            path: "page1",
            element: <PageLibro Page={Page1} />,
          },
          {
            path: "page2",
            element: <PageLibro Page={Page2} />,
          },
          {
            path: "page3",
            element: <PageLibro Page={Page3} />,
          },
          {
            path: "page4",
            element: <PageLibro Page={Page4} />,
          },
          {
            path: "page5",
            element: <PageLibro Page={Page5} />,
          },
          {
            path: "page6",
            element: <PageLibro Page={Page82} />,
          },
          {
            path: "page7",
            element: <PageLibro Page={Page83} />,
          },
          {
            path: "page8",
            element: <PageLibro Page={Page83} />,
          },
          {
            path: "page9",
            element: <PageLibro Page={Page85} />,
          },
          {
            path: "page10",
            element: <PageLibro Page={Page8} />,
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
            element: <PageLibro Page={Page11} />,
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
            element: <PageLibro Page={Page88} />,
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
            element: <PageLibro Page={Page91} />,
          },
          {
            path: "page11",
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
            element: <PageLibro Page={Page92} />,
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
            element: <PageLibro Page={Page19} />,
          },
          {
            path: "page6",
            element: <PageLibro Page={Page93} />,
          },
          {
            path: "page7",
            element: <PageLibro Page={Page94} />,
          },
          {
            path: "page8",
            element: <PageLibro Page={Page95} />,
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
      {
        path: "unit7",
        children: [
          {
            path: "page1",
            element: <PageLibro Page={Page46} />,
          },
          {
            path: "page2",
            element: <PageLibro Page={Page132} />,
          },
          {
            path: "page3",
            element: <PageLibro Page={Page133} />,
          },
          {
            path: "page4",
            element: <PageLibro Page={Page134} />,
          },
          {
            path: "page5",
            element: <PageLibro Page={Page126} />,
          },
          {
            path: "page6",
            element: <PageLibro Page={Page142} />,
          },
          {
            path: "page7",
            element: <PageLibro Page={Page48} />,
          },
          {
            path: "page8",
            element: <PageLibro Page={Page49} />,
          },
          {
            path: "page9",
            element: <PageLibro Page={Page50} />,
          },
          {
            path: "page10",
            element: <PageLibro Page={Page142} />,
          },
          {
            path: "page11",
            element: <PageLibro Page={Page143} />,
          },
          {
            path: "page12",
            element: <PageLibro Page={Page144} />,
          },
          {
            path: "page13",
            element: <PageLibro Page={Page145} />,
          },
          {
            path: "page14",
            element: <PageLibro Page={Page146} />,
          },
        ],
      },
      {
        path: "unit8",
        children: [
          {
            path: "page1",
            element: <PageLibro Page={Page51} />,
          },
          {
            path: "page2",
            element: <PageLibro Page={Page136} />,
          },
          {
            path: "page3",
            element: <PageLibro Page={Page52} />,
          },
          {
            path: "page4",
            element: <PageLibro Page={Page137} />,
          },
          {
            path: "page5",
            element: <PageLibro Page={Page53} />,
          },
          {
            path: "page6",
            element: <PageLibro Page={Page54} />,
          },
          {
            path: "page7",
            element: <PageLibro Page={Page138} />,
          },
          {
            path: "page8",
            element: <PageLibro Page={Page139} />,
          },
          {
            path: "page9",
            element: <PageLibro Page={Page55} />,
          },
          {
            path: "page10",
            element: <PageLibro Page={Page57} />,
          },
          {
            path: "page11",
            element: <PageLibro Page={Page140} />,
          },
          {
            path: "page12",
            element: <PageLibro Page={Page141} />,
          },
        ],
      },
      {
        path: "unit9",
        children: [
          {
            path: "page1",
            element: <PageLibro Page={Page58} />,
          },
          {
            path: "page2",
            element: <PageLibro Page={Page148} />,
          },
          {
            path: "page3",
            element: <PageLibro Page={Page59} />,
          },
          {
            path: "page4",
            element: <PageLibro Page={Page149} />,
          },
          {
            path: "page5",
            element: <PageLibro Page={Page147} />,
          },
          {
            path: "page6",
            element: <PageLibro Page={Page60} />,
          },
        ],
      },
      {
        path: "unit10",
        children: [
          {
            path: "page1",
            element: <PageLibro Page={Page62} />,
          },
          {
            path: "page2",
            element: <PageLibro Page={Page150} />,
          },
          {
            path: "page3",
            element: <PageLibro Page={Page151} />,
          },
          {
            path: "page4",
            element: <PageLibro Page={Page63} />,
          },
          {
            path: "page5",
            element: <PageLibro Page={Page64} />,
          },
          {
            path: "page6",
            element: <PageLibro Page={Page65} />,
          },
          {
            path: "page7",
            element: <PageLibro Page={Page152} />,
          },
          {
            path: "page8",
            element: <PageLibro Page={Page153} />,
          },
        ],
      },
      {
        path: "unit11",
        children: [
          {
            path: "page1",
            element: <PageLibro Page={Page66} />,
          },
          {
            path: "page2",
            element: <PageLibro Page={Page154} />,
          },
          {
            path: "page3",
            element: <PageLibro Page={Page67} />,
          },
          {
            path: "page4",
            element: <PageLibro Page={Page156} />,
          },
          {
            path: "page5",
            element: <PageLibro Page={Page155} />,
          },
          {
            path: "page6",
            element: <PageLibro Page={Page68} />,
          },
          {
            path: "page7",
            element: <PageLibro Page={Page70} />,
          },
          {
            path: "page8",
            element: <PageLibro Page={Page69} />,
          },
          {
            path: "page9",
            element: <PageLibro Page={Page71} />,
          },
          {
            path: "page10",
            element: <PageLibro Page={Page158} />,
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
      { path: "unit8", element: <Unit8 /> },
      { path: "unit9", element: <Unit9 /> },
      { path: "unit10", element: <Unit10 /> },
      { path: "unit11", element: <Unit11 /> },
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
          path: ":bookId",  // Nueva ruta para manejar el ID del libro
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
