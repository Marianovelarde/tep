import { createSlice } from '@reduxjs/toolkit'

const initialState = {
	items: Array.from({ length: 10 }, (_, index) => ({
		id: index + 1,
		examName: `Examen ${index + 1}`,
		professor: `Profesor ${index % 2 === 0 ? 'Pedro Alonso' : 'Querechito Gimenez'}`,
		examDate: new Date(Date.now() + (index + 1) * 86400000).toLocaleDateString(),
		correctAnswers: 12,
		incorrectAnswers: 1,
		totalAnswers: 13,
		score: (Math.random() * 10).toFixed(2), // Calificación aleatoria entre 0 y 10
		status: '',
	})),
}

initialState.items.forEach((exam) => {
	exam.status = exam.score > 4 ? 'Aprobado' : 'Desaprobado'
})

const examsSlice = createSlice({
	name: 'exams',
	initialState,
	reducers: {
		// Puedes agregar más reducers si los necesitas
	},
})

export const selectExams = (state) => state.exams.items

export default examsSlice.reducer
