import Box from '@mui/material/Box'
import * as React from 'react'
import { Typography } from '@mui/material'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'

const formId = 'a1-u2-p1-e1'
const exerciseNum = 1
const exerciseTitle = '1.- Vocabulary exercise'

export default function BasicModal({ exercise }) {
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
		5: null,
		6: null,
		7: null,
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
				Unscramble the letters to form common adjectives.
			</Typography>
			<Box
				sx={{
					height: '10rem',
					width: '100%',
					display: 'flex',
					flexDirection: 'column',
					paddingLeft: '3rem',
					gap: '1.5rem',
					flexWrap: 'wrap',
				}}
			>
				<Box sx={{ display: 'flex', gap: '2rem', alignItems: 'end' }}>
					<Typography
						sx={{ fontWeight: 400, lineHeight: '1rem', width: '7rem' }}
					>
						<b>1.</b> YHAPP
					</Typography>
					<input
						maxLength='5'
						onChange={(e) => changeAnswer(1, e.target.value)}
						type='text'
						style={{
							border: 0,
							borderBottom: '1px solid black',
							width: '8.625rem',
							outline: 'none',
							textTransform: 'uppercase',
							textAlign: 'center',
						}}
					/>
				</Box>
				<Box sx={{ display: 'flex', gap: '2rem', alignItems: 'end' }}>
					<Typography
						sx={{ fontWeight: 400, lineHeight: '1rem', width: '7rem' }}
					>
						<b>2.</b> LASML
					</Typography>
					<input
						maxLength='5'
						onChange={(e) => changeAnswer(2, e.target.value)}
						type='text'
						style={{
							border: 0,
							borderBottom: '1px solid black',
							width: '8.625rem',
							outline: 'none',
							textTransform: 'uppercase',
							textAlign: 'center',
						}}
					/>
				</Box>
				<Box sx={{ display: 'flex', gap: '2rem', alignItems: 'end' }}>
					<Typography
						sx={{ fontWeight: 400, lineHeight: '1rem', width: '7rem' }}
					>
						<b>3.</b> FIDFCLUT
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
							textTransform: 'uppercase',
							textAlign: 'center',
						}}
					/>
				</Box>
				<Box sx={{ display: 'flex', gap: '2rem', alignItems: 'end' }}>
					<Typography
						sx={{ fontWeight: 400, lineHeight: '1rem', width: '7rem' }}
					>
						<b>4.</b> LOD
					</Typography>
					<input
						maxLength='3'
						onChange={(e) => changeAnswer(4, e.target.value)}
						type='text'
						style={{
							border: 0,
							borderBottom: '1px solid black',
							width: '8.625rem',
							outline: 'none',
							textTransform: 'uppercase',
							textAlign: 'center',
						}}
					/>
				</Box>
				<Box sx={{ display: 'flex', gap: '2rem', alignItems: 'end' }}>
					<Typography
						sx={{ fontWeight: 400, lineHeight: '1rem', width: '7rem' }}
					>
						<b>5.</b> DAS
					</Typography>
					<input
						maxLength='3'
						onChange={(e) => changeAnswer(5, e.target.value)}
						type='text'
						style={{
							border: 0,
							borderBottom: '1px solid black',
							width: '8.625rem',
							outline: 'none',
							textTransform: 'uppercase',
							textAlign: 'center',
						}}
					/>
				</Box>
				<Box sx={{ display: 'flex', gap: '2rem', alignItems: 'end' }}>
					<Typography
						sx={{ fontWeight: 400, lineHeight: '1rem', width: '7rem' }}
					>
						<b>6.</b> WEN
					</Typography>
					<input
						maxLength='3'
						onChange={(e) => changeAnswer(6, e.target.value)}
						type='text'
						style={{
							border: 0,
							borderBottom: '1px solid black',
							width: '8.625rem',
							outline: 'none',
							textTransform: 'uppercase',
							textAlign: 'center',
						}}
					/>
				</Box>
				<Box sx={{ display: 'flex', gap: '2rem', alignItems: 'end' }}>
					<Typography
						sx={{ fontWeight: 400, lineHeight: '1rem', width: '7rem' }}
					>
						<b>7.</b> GIB
					</Typography>
					<input
						maxLength='3'
						onChange={(e) => changeAnswer(7, e.target.value)}
						type='text'
						style={{
							border: 0,
							borderBottom: '1px solid black',
							width: '8.625rem',
							outline: 'none',
							textTransform: 'uppercase',
							textAlign: 'center',
						}}
					/>
				</Box>
			</Box>
		</Box>
	)
}
