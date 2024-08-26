import { Suspense, useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import CompletedExercise from './CompletedExerciseItem'
import LoadingExercise from './LoadingExerciseItem'

export default function CustomMenuItem({ exercise }) {
	const { book, unit, page } = useParams()
	const [ModalComponent, setModalComponent] = useState(null)
	const [error, setError] = useState(false)
	const [completed, setCompleted] = useState(false)
	const upperBook = book.toUpperCase()

	const {
		data: completedExercises,
		loading,
		error: fetchError,
	} = useSelector((state) => state.completedExercises)

	useEffect(() => {
		// check if the exercise is complete
		if (completedExercises[upperBook]?.[unit]?.[exercise.id]) {
			setCompleted(true)
		} else setCompleted(false)
	}, [completedExercises, upperBook, unit, exercise.id])

	useEffect(() => {
		const modules = import.meta.glob('../Exercises/*/*/*/*.jsx')
		const loadModalComponent = async () => {
			const filePath = `../Exercises/${upperBook}/${unit}/${page}/${exercise.element}.jsx`
			const module = modules[filePath]
			if (module) {
				const { default: Component } = await module()
				setModalComponent(() => Component)
			} else {
				console.error('Failed to load component:', filePath)
				setError(true)
			}
		}

		if (!completed) loadModalComponent()
	}, [upperBook, unit, page, exercise.element])

	if (loading) {
		return <LoadingExercise />
	}

	if (fetchError || error) {
		return <div>Error : {fetchError || 'Exercise not found.'}</div>
	}

	if (completed) {
		return <CompletedExercise title={exercise.title} />
	}

	return (
		<Suspense fallback={<div>Loading...</div>}>
			{ModalComponent && <ModalComponent exercise={exercise} />}
		</Suspense>
	)
}
