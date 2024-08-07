import Button from '@mui/material/Button'
import Menu from '@mui/material/Menu'
import { lazy, Suspense, useState } from 'react'
import { useParams } from 'react-router-dom'
import styles from './ModalHandler.module.css'

export default function ModalHandler({ exercises }) {
	const [anchorEl, setAnchorEl] = useState(null)
	const open = Boolean(anchorEl)
	const handleClick = (event) => {
		setAnchorEl(event.currentTarget)
	}
	const handleClose = () => {
		setAnchorEl(null)
	}
	return (
		// falta mobile
		<>
			<Button onClick={handleClick} className={styles.button}>
				Exercises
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
	const ModalComponent = lazy(() =>
		import(`../Exercises/${book}/${unit}/${page}/${exercise.element}`),
	)
	return (
		<Suspense fallback={<div>Loading..</div>}>
			<ModalComponent exercise={exercise} closeMenu={closeMenu} />
		</Suspense>
	)
}
