import Box from '@mui/material/Box'
import Modal from '@mui/material/Modal'
import * as React from 'react'
import QuizIcon from '@mui/icons-material/Quiz'
import {
	MenuItem,
	ListItemIcon,
	ListItemText,
	Typography,
	Button,
} from '@mui/material'
import img1 from '@/assets/modalMedia/A1/unit-1/exercise2/1.png'
import img2 from '@/assets/modalMedia/A1/unit-1/exercise2/2.png'
import img3 from '@/assets/modalMedia/A1/unit-1/exercise2/3.png'
import img4 from '@/assets/modalMedia/A1/unit-1/exercise2/4.png'
import img5 from '@/assets/modalMedia/A1/unit-1/exercise2/5.png'
import ModalExercises from '@/Components/ModalExercises/ModalExercises'
import { useState } from 'react'
const style = {
	position: 'absolute',
	top: '50%',
	left: '50%',
	transform: 'translate(-50%, -50%)',
	width: 400,
	height: 400,
	bgcolor: '#164773',
	boxShadow: 24,
	padding: '20px',
}

export default function BasicModal({ exercise }) {
	// ESTO ES UN EJEMPLO
	const [open, setOpen] = React.useState(false)
	const handleClose = () => setOpen(false)
	const handleClick = () => setOpen(true)
	return (
		<>
			<MenuItem onClick={handleClick}>
				<ListItemIcon>
					<QuizIcon fontSize='small' />
				</ListItemIcon>
				<ListItemText>{exercise.title}</ListItemText>
			</MenuItem>
			<Modal
				open={open}
				onClose={handleClose}
				aria-labelledby='modal-modal-title'
				aria-describedby='modal-modal-description'
			>
				<ModalExercises
					close={handleClose}
					Content={Content}
					exerciseTitle={'2. Vocabulary Exercise:'}
				/>
			</Modal>
		</>
	)
}

export function Content() {
	const [answer, setAnswer] = useState([])

	const changeAnswer = (index, ans) => {
		const arrayAnswers = [...answer]
		arrayAnswers[index] = ans
		setAnswer(arrayAnswers)
	}
	return (
		<Box
			sx={{
				display: 'flex',
				flexDirection: 'column',
				gap: '2rem',
				paddingY: '2rem',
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
				Match Greetings with intention
			</Typography>
			<Box
				sx={{
					display: 'flex',
					flexWrap: 'wrap',
					rowGap: '4rem',
					columnGap: '5rem',
					width: '100%',
					justifyContent: 'center',
				}}
			>
				<Box
					sx={{
						display: 'flex',
						flexDirection: 'column',
						alignItems: 'center',
						gap: '1rem',
					}}
				>
					<Box
						sx={{
							display: 'flex',
							flexDirection: 'column',
							alignItems: 'center',
							gap: '1rem',
						}}
					>
						<img
							style={{ width: '8.75rem', height: '5.625rem' }}
							src={img1}
							alt=''
						/>
						<Typography
							sx={{
								fontSize: '16px',
								fontWeight: 400,
								lineHeight: '1.25rem',
								height: '2.5rem',
							}}
						>
							<b>1.</b> Good Evening
						</Typography>
					</Box>
					<input
						style={{
							maxWidth: '8.375rem',
							height: '1.8125rem',
							borderRadius: '1.25rem',
							display: 'flex',
							textAlign: 'center',
							border: '1px solid black',
						}}
						value={answer[0] || ''}
						type='text'
						disabled
					/>
					<Box sx={{ display: 'flex', gap: '1rem' }}>
						<Button
							variant='text'
							onClick={() => {
								changeAnswer(0, 'Morning')
							}}
							sx={{
								fontSize: '16px',
								fontWeight: 700,
								bgcolor: 'white',
								boxShadow: 'none',
								color: answer[0] == 'Morning' ? 'blue' : 'black',
								height: '1.25rem',
							}}
						>
							Morning
						</Button>
						<Button
							variant='text'
							onClick={() => {
								changeAnswer(0, 'Evening')
							}}
							sx={{
								fontSize: '16px',
								fontWeight: 700,
								bgcolor: 'white',
								boxShadow: 'none',
								color: answer[0] == 'Evening' ? 'blue' : 'black',
								height: '1.25rem',
							}}
						>
							Evening
						</Button>
					</Box>
				</Box>
				<Box
					sx={{
						display: 'flex',
						flexDirection: 'column',
						alignItems: 'center',
						gap: '1rem',
					}}
				>
					<Box
						sx={{
							display: 'flex',
							flexDirection: 'column',
							alignItems: 'center',
							gap: '1rem',
						}}
					>
						<img
							style={{ width: '8.75rem', height: '5.625rem' }}
							src={img2}
							alt=''
						/>
						<Typography
							sx={{
								fontSize: '16px',
								fontWeight: 400,
								lineHeight: '1.25rem',
								height: '2.5rem',
							}}
						>
							<b>2.</b> Hello, how are you?
						</Typography>
					</Box>
					<input
						style={{
							maxWidth: '8.375rem',
							height: '1.8125rem',
							borderRadius: '1.25rem',
							display: 'flex',
							textAlign: 'center',
							border: '1px solid black',
						}}
						value={answer[1] || ''}
						type='text'
						disabled
					/>
					<Box sx={{ display: 'flex', gap: '1rem' }}>
						<Button
							variant='text'
							onClick={() => {
								changeAnswer(1, 'Anytime')
							}}
							sx={{
								fontSize: '16px',
								fontWeight: 700,
								bgcolor: 'white',
								boxShadow: 'none',
								color: answer[1] == 'Anytime' ? 'blue' : 'black',
								height: '1.25rem',
							}}
						>
							Anytime
						</Button>
						<Button
							variant='text'
							onClick={() => {
								changeAnswer(1, 'Night')
							}}
							sx={{
								fontSize: '16px',
								fontWeight: 700,
								bgcolor: 'white',
								boxShadow: 'none',
								color: answer[1] == 'Night' ? 'blue' : 'black',
								height: '1.25rem',
							}}
						>
							Night
						</Button>
					</Box>
				</Box>
				<Box
					sx={{
						display: 'flex',
						flexDirection: 'column',
						alignItems: 'center',
						gap: '1rem',
					}}
				>
					<Box
						sx={{
							display: 'flex',
							flexDirection: 'column',
							alignItems: 'center',
							gap: '1rem',
						}}
					>
						<img
							style={{ width: '8.75rem', height: '5.625rem' }}
							src={img3}
							alt=''
						/>
						<Typography
							sx={{
								fontSize: '16px',
								fontWeight: 400,
								lineHeight: '1.25rem',
								height: '2.5rem',
							}}
						>
							<b>3.</b> "Good afternoon, it's nice to see <br />
							you."
						</Typography>
					</Box>
					<input
						style={{
							maxWidth: '8.375rem',
							height: '1.8125rem',
							borderRadius: '1.25rem',
							display: 'flex',
							textAlign: 'center',
							border: '1px solid black',
						}}
						value={answer[2] || ''}
						type='text'
						disabled
					/>
					<Box sx={{ display: 'flex', gap: '1rem' }}>
						<Button
							variant='text'
							onClick={() => {
								changeAnswer(2, 'Afternoon')
							}}
							sx={{
								fontSize: '16px',
								fontWeight: 700,
								bgcolor: 'white',
								boxShadow: 'none',
								color: answer[2] == 'Afternoon' ? 'blue' : 'black',
								height: '1.25rem',
							}}
						>
							Afternoon
						</Button>
						<Button
							variant='text'
							onClick={() => {
								changeAnswer(2, 'Anytime')
							}}
							sx={{
								fontSize: '16px',
								fontWeight: 700,
								bgcolor: 'white',
								boxShadow: 'none',
								color: answer[2] == 'Anytime' ? 'blue' : 'black',
								height: '1.25rem',
							}}
						>
							Anytime
						</Button>
					</Box>
				</Box>
				<Box
					sx={{
						display: 'flex',
						flexDirection: 'column',
						alignItems: 'center',
						gap: '1rem',
					}}
				>
					<Box
						sx={{
							display: 'flex',
							flexDirection: 'column',
							alignItems: 'center',
							gap: '1rem',
						}}
					>
						<img
							style={{ width: '8.75rem', height: '5.625rem' }}
							src={img4}
							alt=''
						/>
						<Typography
							sx={{
								fontSize: '16px',
								fontWeight: 400,
								lineHeight: '1.25rem',
								height: '2.5rem',
							}}
						>
							<b>4.</b> "Have a good night, see <br /> you tomorrow."
						</Typography>
					</Box>
					<input
						style={{
							maxWidth: '8.375rem',
							height: '1.8125rem',
							borderRadius: '1.25rem',
							display: 'flex',
							textAlign: 'center',
							border: '1px solid black',
						}}
						value={answer[3] || ''}
						type='text'
						disabled
					/>
					<Box sx={{ display: 'flex', gap: '1rem' }}>
						<Button
							variant='text'
							onClick={() => {
								changeAnswer(3, 'Night')
							}}
							sx={{
								fontSize: '16px',
								fontWeight: 700,
								bgcolor: 'white',
								boxShadow: 'none',
								color: answer[3] == 'Night' ? 'blue' : 'black',
								height: '1.25rem',
							}}
						>
							Night
						</Button>
						<Button
							variant='text'
							onClick={() => {
								changeAnswer(3, 'Evening')
							}}
							sx={{
								fontSize: '16px',
								fontWeight: 700,
								bgcolor: 'white',
								boxShadow: 'none',
								color: answer[3] == 'Evening' ? 'blue' : 'black',
								height: '1.25rem',
							}}
						>
							Evening
						</Button>
					</Box>
				</Box>
				<Box
					sx={{
						display: 'flex',
						flexDirection: 'column',
						alignItems: 'center',
						gap: '1rem',
					}}
				>
					<Box
						sx={{
							display: 'flex',
							flexDirection: 'column',
							alignItems: 'center',
							gap: '1rem',
						}}
					>
						<img
							style={{ width: '8.75rem', height: '5.625rem' }}
							src={img5}
							alt=''
						/>
						<Typography
							sx={{
								fontSize: '16px',
								fontWeight: 400,
								lineHeight: '1.25rem',
								height: '2.5rem',
							}}
						>
							<b>5.</b> "Take care, good night!"
						</Typography>
					</Box>
					<input
						style={{
							maxWidth: '8.375rem',
							height: '1.8125rem',
							borderRadius: '1.25rem',
							display: 'flex',
							textAlign: 'center',
							border: '1px solid black',
						}}
						value={answer[4] || ''}
						type='text'
						disabled
					/>
					<Box sx={{ display: 'flex', gap: '1rem' }}>
						<Button
							variant='text'
							onClick={() => { git config pull.rebase false 
								changeAnswer(4, 'Night')
							}}
							sx={{
								fontSize: '16px',
								fontWeight: 700,
								bgcolor: 'white',
								boxShadow: 'none',
								color: answer[4] == 'Night' ? 'blue' : 'black',
								height: '1.25rem',
							}}
						>
							Night
						</Button>
						<Button
							variant='text'
							onClick={() => {
								changeAnswer(4, 'Evening')
							}}
							sx={{
								fontSize: '16px',
								fontWeight: 700,
								bgcolor: 'white',
								boxShadow: 'none',
								color: answer[4] == 'Evening' ? 'blue' : 'black',
								height: '1.25rem',
							}}
						>
							Evening
						</Button>
					</Box>
				</Box>
			</Box>
		</Box>
	)
}
