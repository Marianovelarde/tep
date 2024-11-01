import { createBrowserRouter } from 'react-router-dom'
import CompCardGeneralStatistics from '../Components/Cards/CompCardGeneralStatistics'
import CompTableExercises from '../Components/Tables/CompTableExercises'
import LayoutPublic from '../Layouts/LayoutPublic'
import LayoutStudents from '../Layouts/LayoutStudents'
import PageAcademicoInicio from '../Pages/PageAcademicoInicio'
import PageChatTeacher from '../Pages/PageChatTeacher'
import DetailActivityPage from '../Pages/PageDetalleDeActividad'
import PageEvaluaciones from '../Pages/PageEvaluaciones'
import PageListaEstudiantes from '../Pages/PageListaEstudiantes'
import PageLogin from '../Pages/PageLogin'
import NotFound from '../Pages/not-found/PageNotFound'
import PageRedirect from '../Pages/PageRedirect'
import PageActivities from '../Pages/student/PageActivities'
import PageChatWindow from '../Pages/student/PageChatWindow'
import PageContent from '../Pages/student/PageContent'
import PageEditProfile from '../Pages/student/PageEditProfile'
import PageHomeStudent from '../Pages/student/PageHome'
import PageStatistics from '../Pages/student/PageStatistics'
import PageAcademicManagement from '../Pages/teacher/PageAcademicManagement'
import PageEditProfileTeacher from '../Pages/teacher/PageEditProfileTeacher'
import PageHomeTeacher from '../Pages/teacher/PageHome'
import Admin from '@/Pages/admin/PageAdmin'

// ?------------------------------------ Unidades para la sidebar de profesores

import Unit1 from '../Pages/teacher/Unit1'
import Unit2 from '../Pages/teacher/Unit2'
import Unit3 from '../Pages/teacher/Unit3'
import Unit4 from '../Pages/teacher/Unit4'
import Unit5 from '../Pages/teacher/Unit5'
import Unit6 from '../Pages/teacher/Unit6'
import Unit7 from '../Pages/teacher/Unit7'
import Unit8 from '../Pages/teacher/Unit8'
import Unit9 from '../Pages/teacher/Unit9'
import Unit10 from '../Pages/teacher/Unit10'
import Unit11 from '../Pages/teacher/Unit11'

import BookRouteHandler from './BookRouteHandler'

export const router = createBrowserRouter([
	{
		path: '/',
		element: <PageRedirect />,
	},
	{
		path: '/admin',
		element: <Admin />,
	},
	{
		path: '/login',
		element: <PageLogin />,
	},
	{
		path: '/book',
		children: [
			{
				path: ':book/:unit/:page',
				element: <BookRouteHandler />,
			},
			{
				path: '*',
				element: (
					<h1>
						Las rutas cambiaron y ahora son <br />
						book/A2/unit-x/page-x <br /> book/A1/unit-x/page-x
					</h1>
				),
			},
		],
	},
	{
		path: '/homeTeacher',
		element: <LayoutPublic />,
		errorElement: <NotFound />,
		children: [
			{
				index: true,
				element: <PageHomeTeacher />,
			},
			{
				path: 'academicManagement',
				element: <PageAcademicManagement />,
			},
			{
				path: 'Chat',
				element: <PageChatTeacher />,
			},
			{
				path: 'editProfile',
				element: <PageEditProfileTeacher />,
			},
			{
				path: 'detalleActividad',
				element: <DetailActivityPage />,
			},
			{
				path: 'generalStatistics',
				element: <CompCardGeneralStatistics />,
			},
			{
				path: 'evaluaciones',
				element: <PageEvaluaciones />,
			},
			{
				path: 'estudiantes',
				element: <PageListaEstudiantes />,
			},
			{
				path: 'cursos',
				element: <PageAcademicoInicio />,
			},
			{
				path: 'contenido',
				element: <CompTableExercises />,
			},
			{ path: 'unit1', element: <Unit1 /> },
			{ path: 'unit2', element: <Unit2 /> },
			{ path: 'unit3', element: <Unit3 /> },
			{ path: 'unit4', element: <Unit4 /> },
			{ path: 'unit5', element: <Unit5 /> },
			{ path: 'unit6', element: <Unit6 /> },
			{ path: 'unit7', element: <Unit7 /> },
			{ path: 'unit8', element: <Unit8 /> },
			{ path: 'unit9', element: <Unit9 /> },
			{ path: 'unit10', element: <Unit10 /> },
			{ path: 'unit11', element: <Unit11 /> },
		],
	},
	{
		path: '/homeStudent',
		element: <LayoutStudents />,
		errorElement: <NotFound />,
		children: [
			{
				index: true,
				element: <PageHomeStudent />,
			},
			{
				path: 'content',
				children: [
					{
						index: true,
						element: <PageContent />,
					},
					{
						path: ':bookId', // Nueva ruta para manejar el ID del libro
						element: <PageContent />,
					},
					{
						path: 'activities/:bookId',
						element: <PageActivities />,
					},
				],
			},
			{
				path: 'statistics',
				element: <PageStatistics />,
			},
			{
				path: 'chat',
				element: <PageChatWindow />,
			},
			{
				path: 'editProfile',
				element: <PageEditProfile />,
			},
			{
				path: '*',
				element: <NotFound />,
			},
		],
	},
	{
		path: '*',
		element: <NotFound />,
	},
])
