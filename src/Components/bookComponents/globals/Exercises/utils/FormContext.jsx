import axios from 'axios'
import { createContext, useCallback, useState } from 'react'
import { useParams } from 'react-router-dom'

export const FormContext = createContext()

export const FormProvider = ({ children }) => {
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

	const handleRestart = useCallback(() => {}, [])
	const handleShowAnswers = useCallback(() => {}, [])

	const customFunctions = {
		showAnswers: handleShowAnswers,
		startAgain: handleRestart,
	}

	const sendExercise = async (id, answers) => {
		setStatus({ loading: true, error: null, done: false })

		// const url = 'https://tep-back.onrender.com/student/save-answer'
		const url = 'https://tep-back.onrender.com/book'
		try {
			// testear cuando este implementado
			// const response = await axios.post(url, {
			// 	...answers,
			// })
			// cambiar por el de arriba cuando este hecho el endpoint
			const response = await axios(`${url}/${book}/${unit}/${id}`)

			if (response.status !== 200) {
				throw new Error('Error en la solicitud')
			}
			setStatus({ loading: false, error: null, done: true })
			return response.data
		} catch (error) {
			setStatus({ loading: false, error: 'Failed to send', done: false })
			console.error('Error:', error)
		} finally {
			setStatus((prevStatus) => ({ ...prevStatus, loading: false }))
		}
	}
	const getResponses = async (exerciseNumber) => {
		setStatus({ loading: true, error: null, done: false })

		const url = 'https://tep-back.onrender.com/book'
		try {
			const response = await axios(`${url}/${book}/${unit}/${exerciseNumber}`)

			if (response.status !== 200) {
				throw new Error('Error en la solicitud')
			}

			setStatus({ loading: false, error: null, done: true })
			return response.data
		} catch (error) {
			setStatus({ loading: false, error: 'Failed to send', done: false })
			console.log('Error:', error)
		} finally {
			setStatus((prevStatus) => ({ ...prevStatus, loading: false }))
		}
	}
	return (
		<FormContext.Provider
			value={{
				status,
				reset,
				sendExercise,
				getResponses,
				customFunctions,
				setCustomFuctions: (newFunctions) => {
					Object.assign(customFunctions, newFunctions)
				},
			}}
		>
			{children}
		</FormContext.Provider>
	)
}
