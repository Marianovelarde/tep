import axios from 'axios'
import { createContext, useState } from 'react'
import { useParams } from 'react-router-dom'

export const FrontBackContext = createContext()

export const FrontBackProvider = ({ children }) => {
	const { book: bookParam, unit: unitParam } = useParams()

	const initialState = {
		loading: false,
		error: null,
		done: false,
		delete: false,
	}
	const [status, setStatus] = useState(initialState)

	const book = bookParam.toLowerCase()
	const unit = unitParam.split('-').pop()

	const reset = () => setStatus(initialState)

	const url = 'https://tep-back.onrender.com/api'
	const axiosInstance = axios.create({
		baseURL: url,
		validateStatus: function (status) {
			return status !== 200
		},
	})

	 axiosInstance.interceptors.request.use((config) => {
		const token = localStorage.getItem('token');
		if (token) {
			config.headers.Authorization = `Bearer ${token}`
		}
		return config;
	 }, (error) => {
		return Promise.reject(error);
	 })
	const handlePromise = (promise) => {
		return promise
			.then((response) => {
				if (response.status === 401) {
					console.log('Solicitud correcta, pero faltan credenciales')
				}
				return response;
			})
			.catch((error) => {
				console.log('Fallo la solicitud, no se conecta con la BD', error);
				throw error;
			})
	}

	const axiosBase = (send, del, axiosFx) => {
		
		if (send) {
			setStatus({ loading: true, error: null, done: false, delete: false })
		}

		if (del) {
			setStatus({ loading: false, error: null, done: false, delete: true })
		}

		try {
			const response = axiosFx
			if (send) {
				setStatus({ loading: false, error: null, done: true, delete: false })
			}
			return response.data
		} catch (error) {
			if (send) {
				setStatus({
					loading: false,
					error: 'Failed to send',
					done: false,
					delete: false,
				})
			}
			console.error(
				'Error:',
				error.response ? error.response.data : error.message,
			)
		} finally {
			if (send || del) {
				setTimeout(() => {
					setStatus((prevStatus) => ({
						...prevStatus,
						loading: false,
						delete: false,
					}))
				}, 2000)
			}
		}
	}

	const postAnswers = async (answers) => {
		const token = localStorage.getItem('token');
		console.log('Enviando Token', token);
		return axiosBase(
			true,
			false,
			await handlePromise(axiosInstance.post(`${url}/studentAnswers`, answers)),
		)}

	// /api/studentAnswers/:book/:chapter/:exerciseNum
	// Start again
	const deleteAnswers = async (exerciseNumber) => {
		const token = localStorage.getItem('token');
		console.log('Enviando Token', token);
		return axiosBase(
			false,
			true,
			await handlePromise(
				axiosInstance.delete(
					`${url}/studentAnswers/${book}/${unit}/${exerciseNumber}`,
				),
			),
		)
	}
		

	// /api/studentAnswers/:id
	// Es para la corrección del docente de las respuestas del estudiante que son para desarrollar
	// Ej: PATCH actualizar el campo 'isCorrect' --> http://localhost:3000/api/studentAnswers/66ccb673add5f2c103de98dc
	const patchStudentAnswer = async (studentId) =>
		axiosBase(
			true,
			false,
			await handlePromise(axiosInstance.patch(`${url}/studentAnswers/${studentId}`)),
		)

	// /api/bookAnswers/:book/:chapter/:exerciseNum
	const getCorrectAnswers = async (exerciseNumber) =>
		axiosBase(
			true,
			false,
			await handlePromise(
				axiosInstance.get(`${url}/bookAnswers/${book}/${unit}/${exerciseNumber}`),
			),
		)

	// /api/bookAnswers/:book/:chapter/:exerciseNum/:answerNum
	const getThisCorrectAnswer = async (exerciseNumber, answerNumber) =>
		axiosBase(
			false,
			false,
			await handlePromise(
				axiosInstance.get(
					`${url}/bookAnswers/${book}/${unit}/${exerciseNumber}/${answerNumber}`,
				),
			),
		)

	// /api/studentAnswers/:student_id
	const getStudentAnswers = async (studentId) =>
		axiosBase(
			false,
			false,
			await handlePromise(axiosInstance.get(`${url}/studentAnswers/${studentId}`)),
		)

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
			}}
		>
			{children}
		</FrontBackContext.Provider>
	)
}
