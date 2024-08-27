import { Button } from '@mui/material'
import SendIcon from '@mui/icons-material/Send'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import ErrorIcon from '@mui/icons-material/Error'
import CircularProgress from '@mui/material/CircularProgress'
import { useEffect, useState } from 'react'
import styles from './SendButton.module.css'
import { useDispatch } from 'react-redux'
import { addExercise } from '@/Redux/Slices/completedExercisesSlice'

export default function SendButton() {
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState(null)
	const [done, setDone] = useState(false)

	const dispatch = useDispatch()

	const handleClick = async () => {
		// agrega el exercise a la lista de completos
		setLoading(true)
		setError(null)
		setDone(false)

		try {
			const response = await fetch(
				'https://jsonplaceholder.typicode.com/posts',
				{
					method: 'POST',
					body: JSON.stringify({
						title: 'foo',
						body: 'bar',
						userId: 1,
					}),
					headers: {
						'Content-type': 'application/json; charset=UTF-8',
					},
				},
			)

			if (!response.ok) {
				throw new Error('Error en la solicitud')
			}

			const data = await response.json()
			console.log(data)
			setDone(true)
		} catch (err) {
			console.error(err)
			setError('Failed to send')
		} finally {
			setLoading(false)
		}
	}
	useEffect(() => {
		return () => {
			if (done) {
				dispatch(addExercise({ book: 'A1', unit: 'unit-5', exerciseNumber: 1 }))
			}
		}
	}, [dispatch, done])

	const getIcon = () => {
		if (loading) return <CircularProgress size={20} />
		if (done) return <CheckCircleIcon />
		if (error) return <ErrorIcon />
		return <SendIcon />
	}

	const getLabel = () => {
		if (loading) return 'Loading...'
		if (done) return 'Done'
		if (error) return 'Error'
		return 'Send'
	}

	const getButtonClass = () => {
		if (loading) return `${styles.button} ${styles.loading}`
		if (done) return `${styles.button} ${styles.done}`
		if (error) return `${styles.button} ${styles.error}`
		return `${styles.button} ${styles.default}`
	}

	return (
		<Button
			variant='contained'
			endIcon={getIcon()}
			disabled={loading || done}
			onClick={handleClick}
			className={getButtonClass()}
		>
			{getLabel()}
		</Button>
	)
}
