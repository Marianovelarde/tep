import { createSlice } from '@reduxjs/toolkit'

const initialState = {
	items: Array.from({ length: 25 }, (_, index) => ({
		id: index + 1,
		unit: `Unidad ${index + 1}`,
		status: index % 2 === 0 ? 'En progreso' : 'Pendiente',
	})),
}

const tableSlice = createSlice({
	name: 'table',
	initialState,
	reducers: {
		// Aquí puedes agregar acciones si las necesitas
	},
})

export const selectItems = (state) => state.table.items

export default tableSlice.reducer
