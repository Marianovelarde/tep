import { createSlice } from '@reduxjs/toolkit'

const initialState = {
	items: Array.from({ length: 5 }, (_, index) => ({
		id: index + 1,
		unit: `Unit ${index + 1}`,
		vocabularyExercise: `Vocabulary Exercise ${index + 1}`,
		taskProgress: Math.floor(Math.random() * 100) + 1,
		status: 'En progreso',
		deadline: new Date(Date.now() + (index + 1) * 86400000).toLocaleDateString(),
	})),
}

const tableActivitiesSlice = createSlice({
	name: 'tableActivities',
	initialState,
	reducers: {
		// Puedes agregar más reducers si los necesitas
	},
})

export const selectActivities = (state) => state.tableActivities.items

export default tableActivitiesSlice.reducer
