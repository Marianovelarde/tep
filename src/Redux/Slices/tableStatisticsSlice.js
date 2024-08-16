import { createSlice } from '@reduxjs/toolkit'

const initialState = {
	items: Array.from({ length: 5 }, (_, index) => ({
		id: index + 1,
		unit: `Unit ${index + 1}`,
		vocabularyExercise: `Vocabulary Exercise ${index + 1}`,
		taskProgress: 100, // Todos los porcentajes al 100%
		status: 'Terminado', // Status configurado como "Terminado"
		deadline: new Date(Date.now() + (index + 1) * 86400000).toLocaleDateString(),
	})),
}

const tableStatisticsSlice = createSlice({
	name: 'tableStatistics',
	initialState,
	reducers: {
		// Puedes agregar más reducers si los necesitas
	},
})

export const selectStatistics = (state) => state.tableStatistics.items

export default tableStatisticsSlice.reducer
