import { configureStore } from '@reduxjs/toolkit'
import tokenMiddleware from './middleware/tokenMiddleware'
import booksReducer from './Slices/bookSlice'
import examsSlice from './Slices/examsSlice'
import tableActivitiesSlice from './Slices/tableActivitiesSlice'
import tableReducer from './Slices/tableSlice'
import tableStatisticsSlice from './Slices/tableStatisticsSlice'
import userReducer from './Slices/userSlice'
import teachersSlice from './Slices/teachersSlice'
import studentsSlice from './Slices/studentsSlice'
// import booksReducer from './Slices/bookSliceApi'
import { booksApi } from './Slices/bookSliceApi'
import { CourseApi } from './Slices/courseSlice'

const store = configureStore({
	reducer: {
		books: booksReducer,
		[booksApi.reducerPath]: booksApi.reducer,
		[CourseApi.reducerPath]: CourseApi.reducer,
		table: tableReducer,
		tableActivities: tableActivitiesSlice,
		tableStatistics: tableStatisticsSlice,
		exams: examsSlice,
		user: userReducer,
		teachers: teachersSlice,
		students: studentsSlice,
	},
	middleware: (getDefaultMiddleware) =>
		getDefaultMiddleware().concat(booksApi.middleware,CourseApi.middleware ,tokenMiddleware),
})

export default store
