import * as React from 'react'
import Box from '@mui/material/Box'
import { Typography } from '@mui/material'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'

const formId = 'a1-u2-p2-e3a'
const exerciseNum = '3a'
const exerciseTitle = '3.- Grammar Focus: it’s/it’s not'

export default function BasicModal({ exercise }) {
	// ESTO ES UN EJEMPLO
	const [open, setOpen] = React.useState(false)
	const handleClose = () => setOpen(false)
	const handleClick = () => setOpen(true)

	return (
		<ModalContainer
			open={open}
			handleClick={handleClick}
			handleClose={handleClose}
			exercise={exercise}
			exerciseTitle={exerciseTitle}
			Content={Content}
			formId={formId}
			exerciseNum={exerciseNum}
			sx={{ overflow: 'hidden' }}
		/>
	)
}

export function Content() {
	const actualAnswer = {
		1: null,
		2: null,
		3: null,
		4: null,
	}
	const changeAnswer = (index, ans) => {
		if (ans.length == 0) {
			actualAnswer[index] = null
		} else {
			actualAnswer[index] = ans
		}
	}
	return (
		<Box
			sx={{
				display: 'flex',
				flexDirection: 'column',
				gap: '2rem',
				paddingTop: '1rem',
				paddingBottom: '2rem',
			}}
		>
			<Typography
				sx={{
					fontSize: '1rem',
					fontWeight: 400,
					paddingLeft: '2rem',
					lineHeight: '1.25rem',
				}}
			>
				Fill in the blanks with 'it's' or 'it's not':
			</Typography>
			<Box
				sx={{
					display: 'flex',
					flexDirection: 'column',
					gap: '1rem',
					flexWrap: 'wrap',
					height: '4rem',
					paddingLeft: '3rem',
					justifyContent: 'space-between',
				}}
			>
				<Box sx={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
					<Typography
						sx={{ fontWeight: 700, fontSize: '1rem', lineHeight: '1rem' }}
					>
						1.
					</Typography>
					<input
						maxLength='8'
						onChange={(e) => changeAnswer(1, e.target.value)}
						type='text'
						style={{
							border: 0,
							borderBottom: '1px solid black',
							width: '8.625rem',
							outline: 'none',
							textAlign: 'center',
							fontSize: '1rem',
							fontWeight: 400,
							fontFamily: 'Montserrat',
						}}
					/>
					<Typography
						sx={{ fontWeight: 400, fontSize: '1rem', lineHeight: '1rem' }}
					>
						a big city. It’s small
					</Typography>
				</Box>
				<Box sx={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
					<Typography
						sx={{ fontWeight: 700, fontSize: '1rem', lineHeight: '1rem' }}
					>
						2.
					</Typography>
					<input
						maxLength='8'
						onChange={(e) => changeAnswer(2, e.target.value)}
						type='text'
						style={{
							border: 0,
							borderBottom: '1px solid black',
							width: '8.625rem',
							outline: 'none',
							textAlign: 'center',
							textAlign: 'center',
							fontSize: '1rem',
							fontWeight: 400,
							fontFamily: 'Montserrat',
						}}
					/>
					<Typography
						sx={{ fontWeight: 400, fontSize: '1rem', lineHeight: '1rem' }}
					>
						a book. It’s a notebook
					</Typography>
				</Box>
				<Box sx={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
					<Typography
						sx={{ fontWeight: 700, fontSize: '1rem', lineHeight: '1rem' }}
					>
						3.
					</Typography>
					<input
						maxLength='8'
						onChange={(e) => changeAnswer(3, e.target.value)}
						type='text'
						style={{
							border: 0,
							borderBottom: '1px solid black',
							width: '8.625rem',
							outline: 'none',
							textAlign: 'center',
							fontSize: '1rem',
							fontWeight: 400,
							fontFamily: 'Montserrat',
						}}
					/>
					<Typography
						sx={{ fontWeight: 400, fontSize: '1rem', lineHeight: '1rem' }}
					>
						a big house
					</Typography>
				</Box>
				<Box sx={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
					<Typography
						sx={{ fontWeight: 700, fontSize: '1rem', lineHeight: '1rem' }}
					>
						4.
					</Typography>
					<input
						maxLength='8'
						onChange={(e) => changeAnswer(4, e.target.value)}
						type='text'
						style={{
							border: 0,
							borderBottom: '1px solid black',
							width: '8.625rem',
							outline: 'none',
							textAlign: 'center',
							fontSize: '1rem',
							fontWeight: 400,
							fontFamily: 'Montserrat',
						}}
					/>
					<Typography
						sx={{ fontWeight: 400, fontSize: '1rem', lineHeight: '1rem' }}
					>
						your dog
					</Typography>
				</Box>
			</Box>
		</Box>
	)
}
