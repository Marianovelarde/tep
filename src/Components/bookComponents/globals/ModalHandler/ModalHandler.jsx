import Button from '@mui/material/Button'
import Menu from '@mui/material/Menu'
import { useState, useEffect, Suspense } from 'react'
import { useParams } from 'react-router-dom'
import { MenuBook } from '@mui/icons-material'
import { Colors } from '@/utils/Colors'
import { Typography } from '@mui/material'

export default function ModalHandler({ exercises = [] }) {
	const [anchorEl, setAnchorEl] = useState(null)
	const open = Boolean(anchorEl)
	const handleClick = (event) => {
		setAnchorEl(event.currentTarget)
	}
	const handleClose = () => {
		setAnchorEl(null)
	}
	return (
		<>
			<Button
				disabled={exercises.length === 0}
				onClick={handleClick}
				variant='contained'
				size='small'
				startIcon={<MenuBook />}
				sx={{
					margin: '.5rem',
					backgroundColor: Colors.blue.main,
					padding: { xs: '.25rem .5rem', sm: '.5rem 1rem' },
				}}
			>
				<Typography
					sx={{
						fontSize: {
							xs: '.65rem',
							sm: '0.8rem',
						},
						color: Colors.bookA2Paragraph.contrast,
						fontWeight: 600,
					}}
				>
					Exercises
				</Typography>
			</Button>

			<Menu anchorEl={anchorEl} open={open} onClose={handleClose}>
				{exercises.map((exercise, index) => (
					<CustomMenuItem
						closeMenu={handleClose}
						exercise={exercise}
						key={index}
					/>
				))}
			</Menu>
		</>
	)
}

const CustomMenuItem = ({ exercise, closeMenu }) => {
	const { book, unit, page } = useParams()
	const [ModalComponent, setModalComponent] = useState(null)
	const [error, setError] = useState(false)
	const newBook = book.toUpperCase()

	useEffect(() => {
		const modules = import.meta.glob('../Exercises/*/*/*/*.jsx')

		const loadModalComponent = async () => {
			const filePath = `../Exercises/${newBook}/${unit}/${page}/${exercise.element}.jsx`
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
	}, [newBook, unit, page, exercise.element])

	if (error) {
		return <div>Exercise not found.</div>
	}

	return (
		<>
			<Suspense fallback={<div>Loading...</div>}>
				{ModalComponent && (
					<ModalComponent exercise={exercise} closeMenu={closeMenu} />
				)}
			</Suspense>
		</>
	)
}
