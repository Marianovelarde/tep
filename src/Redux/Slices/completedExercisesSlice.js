import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

export const fetchExercises = createAsyncThunk(
	'exercises/fetchExercises',
	async (_, { getState }) => {
		const state = getState().completedExercises
		if (state.data === null) {
			// falta manejo de errores
			// const response = await fetch('https://dummyjson.com/quotes')
			// const data = await response.json()
			// return data
			return { A1: { 'unit-5': { 3: true }, 'unit-6': { 1: true, 4: true } } }
		} else {
			return state.data
		}
	},
)

const initialState = {
	data: null,
	loading: false,
	error: null,
}

const exercisesSlice = createSlice({
	name: 'exercises',
	initialState,
	reducers: {
		addExercise: (state, action) => {
			const { book, unit, exerciseNumber } = action.payload
			if (state.data) {
				console.log(state, state.data)
				if (!state.data[book]) {
					state.data[book] = {}
				}
				if (!state.data[book][unit]) {
					state.data[book][unit] = {}
				}
				state.data[book][unit][exerciseNumber] = true
			}
		},
	},
	extraReducers: (builder) => {
		builder
			.addCase(fetchExercises.pending, (state) => {
				state.loading = true
				state.error = null
			})
			.addCase(fetchExercises.fulfilled, (state, action) => {
				state.loading = false
				state.data = action.payload
			})
			.addCase(fetchExercises.rejected, (state, action) => {
				state.loading = false
				state.error = action.payload || 'Failed to fetch exercises'
			})
	},
})

export const { addExercise } = exercisesSlice.actions

export default exercisesSlice.reducer
