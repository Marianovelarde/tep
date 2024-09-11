import { Colors } from '@/utils/Colors'
import { MenuBook } from '@mui/icons-material'
import { Typography } from '@mui/material'
import Button from '@mui/material/Button'
import Menu from '@mui/material/Menu'
import { useState } from 'react'
import CustomMenuItem from './CustomMenuItem'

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
