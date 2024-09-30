import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

export const fetchStudents = createAsyncThunk(
	'students/fetchStudents',
	async (_, { getState, rejectWithValue }) => {
		const token = getState().user.token

		try {
			const response = await fetch(
				'https://tep-back.onrender.com/api/students',
				{
					headers: {
						Authorization: `Bearer ${token}`,
					},
				},
			)

			console.log(response)

			if (!response.ok) {
				const errorData = await response.json()
				return rejectWithValue(errorData)
			}

			const data = await response.json()
			console.log(data.data)

			return data.data
		} catch (error) {
			return rejectWithValue(error.message || 'Error de conexión')
		}
	},
)

const studentsSlice = createSlice({
	name: 'students',
	initialState: {
		studentsList: [],
		status: 'idle',
		error: null,
	},
	reducers: {
		clearStudents: (state) => {
			state.studentsList = []
		},
	},
	extraReducers: (builder) => {
		builder
			.addCase(fetchStudents.pending, (state) => {
				state.status = 'loading'
			})
			.addCase(fetchStudents.fulfilled, (state, action) => {
				state.status = 'succeeded'
				state.studentsList = action.payload
			})
			.addCase(fetchStudents.rejected, (state, action) => {
				state.status = 'failed'
				state.error = action.payload || 'Error al traer estudiantes'
			})
	},
})

export const { clearStudents } = studentsSlice.actions

export default studentsSlice.reducer
