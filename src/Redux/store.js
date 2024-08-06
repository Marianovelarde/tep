import { configureStore } from '@reduxjs/toolkit'
import booksReducer from './Slices/bookSlice'
import tableReducer from './Slices/tableSlice'

const store = configureStore({
	reducer: {
		books: booksReducer,
		table: tableReducer,
	},
})

export default store
