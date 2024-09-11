import axios from 'axios'
import { createContext, useCallback, useState } from 'react'
import { useParams } from 'react-router-dom'

export const FrontBackContext = createContext()

export const FrontBackProvider = ({ children }) => {
	const { book: bookParam, unit: unitParam } = useParams()

	const initialState = {
		loading: false,
		error: null,
		done: false,
	}
	const [status, setStatus] = useState(initialState)

	const book = bookParam.toLowerCase()
	const unit = unitParam.split('-').pop()

	const reset = () => setStatus(initialState)

	const url = 'https://tep-back.onrender.com/api'

	const axiosBase = (axiosFx) => {
		setStatus({ loading: true, error: null, done: false })

		try {
			const response = axiosFx
			/* if (response.status !== 200) {
				throw new Error('Error en la solicitud')
			} */
			setStatus({ loading: false, error: null, done: true })
			console.log('Response:', response.data);
			
			return response.data
		} catch (error) {
			setStatus({ loading: false, error: 'Failed to send', done: false })
			console.error('Error:', error.response ? error.response.data : error.message);
		} 			finally {
			setStatus((prevStatus) => ({ ...prevStatus, loading: false }))
		}
	}

	// /api/studentAnswers
	// send - ejemplo como enviar
	/* {
		"book": "a1",
		"chapter": "1",
		"exerciseNum": "3",
		"studentAnswers": {
			"1": ...
		  }
	  } */
	const postAnswers = async (answers) => axiosBase(await axios.post(`${url}/studentAnswers`, 
		answers,
	))

	// /api/studentAnswers/:book/:chapter/:exerciseNum
	// Start again
	const deleteAnswers = async (exerciseNumber) => axiosBase(await axios.delete(`${url}/studentAnswers/${book}/${unit}/${exerciseNumber}`))

	// /api/studentAnswers/:id
	// Es para la corrección del docente de las respuestas del estudiante que son para desarrollar
	// Ej: PATCH actualizar el campo 'isCorrect' --> http://localhost:3000/api/studentAnswers/66ccb673add5f2c103de98dc
	const patchStudentAnswer = async (studentId) => axiosBase(await axios.patch(`${url}/studentAnswers/${studentId}`))
	
	// /api/bookAnswers/:book/:chapter/:exerciseNum
	const getCorrectAnswers = async (exerciseNumber) => axiosBase(await axios.get(`${url}/bookAnswers/${book}/${unit}/${exerciseNumber}`))

	// /api/bookAnswers/:book/:chapter/:exerciseNum/:answerNum
	const getThisCorrectAnswer = async (exerciseNumber, answerNumber) => axiosBase(await axios.get(`${url}/bookAnswers/${book}/${unit}/${exerciseNumber}/${answerNumber}`))

	// /api/studentAnswers/:student_id
	const getStudentAnswers = async (studentId) => axiosBase(studentId, await axios.get(`${url}/studentAnswers/${studentId}`))
	
	const handleRestart = useCallback(() => {}, [])
	const handleShowAnswers = useCallback(() => {}, [])

	const customFunctions = {
		showAnswers: handleShowAnswers,
		startAgain: handleRestart,
	}

	return (
		<FrontBackContext.Provider
			value={{
				book,
				unit,
				status,
				reset,
				postAnswers,
				deleteAnswers,
				patchStudentAnswer,
				getCorrectAnswers,
				getThisCorrectAnswer,
				getStudentAnswers,
				customFunctions,
				setCustomFuctions: (newFunctions) => {
					Object.assign(customFunctions, newFunctions)
				},
			}}
		>
			{children}
		</FrontBackContext.Provider>
	)
}
