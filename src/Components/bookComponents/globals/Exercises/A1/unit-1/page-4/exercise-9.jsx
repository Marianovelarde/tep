import Box from '@mui/material/Box'
import * as React from 'react'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import { Typography } from '@mui/material'
import img1 from '@/assets/modalMedia/A1/unit-1/exercise9/1.png'

export default function BasicModal({ exercise }) {
	const formId = 'a1-u1-p4-e9'
	const exerciseNum = 9
	const exerciseTitle = '9.- Reading activity: comprehension questions'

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
	return (
		<Box
			sx={{
				display: 'flex',
				flexDirection: 'column',
				alignItems: 'center',
				gap: '2rem',
				paddingTop: '1rem',
				paddingBottom: '2rem',
			}}
		>
			<Typography
				sx={{
					fontSize: '16px',
					fontWeight: 400,
					paddingLeft: '2rem',
					width: '100%',
				}}
			>
				Read a paragraph about Ecuador. Answer the questions below
			</Typography>
			<Box
				sx={{
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
					gap: '1rem',
					width: '33.75rem',
				}}
			>
				<img src={img1} alt='' />
				<Typography
					sx={{
						textAlign: 'justify',
						fontSize: '15px',
						fontWeight: 400,
						lineHeight: '1.125rem',
					}}
				>
					Ecuador is a beautiful country in South America. It is known for its
					rich culture and diverse landscapes. The capital of Ecuador is Quito.
					Quito is home to the Middle of the World Monument, marking the
					equator’s line. In Ecuador, people often eat empanadas, a type of
					stuffed pastry, for breakfast. They are also fond of seafood and
					plantains. A popular Ecuadorian dish is ceviche, a seafood dish
					marinated in citrus juices.
				</Typography>
			</Box>
			<Box
				sx={{
					display: 'flex',
					flexDirection: 'column',
					gap: '2rem',
					width: '33.75rem',
				}}
			>
				<Box
					sx={{
						display: 'flex',
						justifyContent: 'space-between',
						alignItems: 'end',
					}}
				>
					<Typography
						sx={{
							fontWeight: 400,
							fontSize: '15px',
							lineHeight: '1rem',
							width: '16rem',
						}}
					>
						What is the capital of Ecuador?
					</Typography>
					<input
						type='text'
						style={{
							width: '15.125rem',
							height: '1.25rem',
							border: 0,
							borderBottom: '1px solid #000000',
							outline: 'none',
						}}
					/>
				</Box>
				<Box
					sx={{
						display: 'flex',
						justifyContent: 'space-between',
						alignItems: 'end',
					}}
				>
					<Typography
						sx={{
							fontWeight: 400,
							fontSize: '15px',
							lineHeight: '1rem',
							width: '16rem',
						}}
					>
						What is a popular Ecuadorian dish mentioned in the paragraph?
					</Typography>
					<input
						type='text'
						style={{
							width: '15.125rem',
							height: '1.25rem',
							border: 0,
							borderBottom: '1px solid #000000',
							outline: 'none',
						}}
					/>
				</Box>
				<Box
					sx={{
						display: 'flex',
						justifyContent: 'space-between',
						alignItems: 'end',
					}}
				>
					<Typography
						sx={{
							fontWeight: 400,
							fontSize: '15px',
							lineHeight: '1rem',
							width: '16rem',
						}}
					>
						What is the name of a famous monument in Quito?
					</Typography>
					<input
						type='text'
						style={{
							width: '15.125rem',
							height: '1.25rem',
							border: 0,
							borderBottom: '1px solid #000000',
							outline: 'none',
						}}
					/>
				</Box>
				<Box
					sx={{
						display: 'flex',
						justifyContent: 'space-between',
						alignItems: 'end',
					}}
				>
					<Typography
						sx={{
							fontWeight: 400,
							fontSize: '15px',
							lineHeight: '1rem',
							width: '16rem',
						}}
					>
						What do people in Ecuador often eat for breakfast?
					</Typography>
					<input
						type='text'
						style={{
							width: '15.125rem',
							height: '1.25rem',
							border: 0,
							borderBottom: '1px solid #000000',
							outline: 'none',
						}}
					/>
				</Box>
			</Box>
		</Box>
	)
}
