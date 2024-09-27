import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

export const fetchTeachers = createAsyncThunk(
	'teachers/fetchTeachers',
	async (_, { getState, rejectWithValue }) => {
		const token = getState().user.token

		try {
			const response = await fetch(
				'https://tep-back.onrender.com/api/teachers',
				{
					headers: {
						Authorization: `Bearer ${token}`,
					},
				},
			)

			if (!response.ok) {
				const errorData = await response.json()
				return rejectWithValue(errorData)
			}

			const data = await response.json()
			return data
		} catch (error) {
			return rejectWithValue(error.message || 'Error de conexión')
		}
	},
)

const teachersSlice = createSlice({
	name: 'teachers',
	initialState: {
		teachersList: [],
		status: 'idle',
		error: null,
	},
	reducers: {},
	extraReducers: (builder) => {
		builder
			.addCase(fetchTeachers.pending, (state) => {
				state.status = 'loading'
			})
			.addCase(fetchTeachers.fulfilled, (state, action) => {
				state.status = 'succeeded'
				state.teachersList = action.payload
			})
			.addCase(fetchTeachers.rejected, (state, action) => {
				state.status = 'failed'
				state.error = action.payload || 'Error al traer profesores'
			})
	},
})

export default teachersSlice.reducer
