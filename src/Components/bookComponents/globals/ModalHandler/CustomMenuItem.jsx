import { Suspense, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { FrontBackProvider } from '@/Context/FrontBackContext'

export default function CustomMenuItem({ exercise }) {
	const { book, unit, page } = useParams()
	const [ModalComponent, setModalComponent] = useState(null)
	const [error, setError] = useState(false)
	const upperBook = book.toUpperCase()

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

		loadModalComponent()
	}, [upperBook, unit, page, exercise.element])

	if (error) {
		return <div>Exercise not found.</div>
	}

	return (
		<FrontBackProvider>
			<Suspense fallback={<div>Loading...</div>}>
				{ModalComponent && <ModalComponent exercise={exercise} />}
			</Suspense>
		</FrontBackProvider>
	)
}
