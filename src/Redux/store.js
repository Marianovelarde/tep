import { configureStore } from '@reduxjs/toolkit'
import booksReducer from './Slices/bookSlice'
import examsSlice from './Slices/examsSlice'
import tableActivitiesSlice from './Slices/tableActivitiesSlice'
import tableReducer from './Slices/tableSlice'
import tableStatisticsSlice from './Slices/tableStatisticsSlice'
import userReducer from './Slices/userSlice'

const store = configureStore({
	reducer: {
		books: booksReducer,
		table: tableReducer,
		tableActivities: tableActivitiesSlice,
		tableStatistics: tableStatisticsSlice,
		exams: examsSlice,
		user: userReducer,
	},
})

export default store
