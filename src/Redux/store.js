import { configureStore } from '@reduxjs/toolkit'
import booksReducer from './Slices/bookSlice'
import tableReducer from './Slices/tableSlice'
import tableActivitiesSlice from './Slices/tableActivitiesSlice'

const store = configureStore({
	reducer: {
		books: booksReducer,
		table: tableReducer,
		tableActivities: tableActivitiesSlice,
	},
})

export default store
