import { configureStore } from '@reduxjs/toolkit'
import booksReducer from './Slices/bookSlice'
import tableReducer from './Slices/tableSlice'
import tableActivitiesSlice from './Slices/tableActivitiesSlice'
import tableStatisticsSlice from './Slices/tableStatisticsSlice'
import examsSlice from './Slices/examsSlice'

const store = configureStore({
	reducer: {
		books: booksReducer,
		table: tableReducer,
		tableActivities: tableActivitiesSlice,
		tableStatistics: tableStatisticsSlice,
		exams: examsSlice,
	},
})

export default store
