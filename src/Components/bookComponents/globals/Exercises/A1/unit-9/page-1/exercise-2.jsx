import { useState } from 'react'

//Material Ui
import Box from '@mui/material/Box'
import MenuItem from '@mui/material/MenuItem'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'
import Modal from '@mui/material/Modal'
import Stack from '@mui/material/Stack'
import Grid from '@mui/material/Grid'
import ListItem from '@mui/material/ListItem'

//Material Icon
import QuizIcon from '@mui/icons-material/Quiz'

//Component
import ModalExercises from '@/Components/ModalExercises/ModalExercises'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'

export default function BasicModal({ exercise }) {
	const [open, setOpen] = useState(false)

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
					exerciseTitle={'2.- WORD SEARCH'}
				/>
			</Modal>
		</>
	)
}

export function Content() {
	const [answer] = useState([
		'Airplane',
		'Bus',
		'Train',
		'Taxi',
		'Bicycle',
		'Ship',
		'Scooter',
		'Subway ',
		'Car',
		'Tram',
		'Helicopter',
		'Motorbike',
		'Ferry',
		'Yacht',
		'Balloon (Hot Air Balloon)',
		'Truck',
		'Van',
		'Sailboat',
		'Cable Car',
		'Hovercraf',
	])

	const [sopa] = useState([
		['H', 'O', 'V', 'E', 'R', 'C', 'R', 'A', 'F', 'T', 'U', 'X', 'Z', 'D', 'L'],
		['H', 'E', 'L', 'I', 'C', 'O', 'P', 'T', 'E', 'R', 'X', 'J', 'A', 'K', 'N'],
		['V', 'Z', 'P', 'H', 'C', 'E', 'M', 'O', 'T', 'O', 'R', 'B', 'I', 'K', 'E'],
		['T', 'H', 'F', 'K', 'P', 'A', 'D', 'Q', 'F', 'B', 'T', 'L', 'R', 'B', 'G'],
		['R', 'C', 'T', 'D', 'S', 'A', 'B', 'X', 'Q', 'I', 'L', 'S', 'B', 'U', 'S'],
		['U', 'Z', 'V', 'U', 'C', 'K', 'E', 'L', 'P', 'C', 'T', 'T', 'R', 'A', 'M'],
		['C', 'P', 'F', 'V', 'O', 'A', 'X', 'W', 'E', 'Y', 'P', 'H', 'T', 'Y', 'X'],
		['K', 'B', 'E', 'A', 'O', 'V', 'R', 'F', 'V', 'C', 'A', 'S', 'U', 'W', 'U'],
		['Z', 'I', 'R', 'N', 'T', 'S', 'P', 'R', 'W', 'L', 'A', 'H', 'O', 'T', 'M'],
		['S', 'S', 'R', 'K', 'E', 'Y', 'U', 'A', 'V', 'E', 'F', 'R', 'P', 'A', 'W'],
		['K', 'H', 'Y', 'Q', 'R', 'U', 'Y', 'B', 'E', 'C', 'Y', 'B', 'V', 'X', 'C'],
		['I', 'S', 'I', 'U', 'A', 'B', 'A', 'Q', 'W', 'C', 'M', 'A', 'V', 'I', 'V'],
		['A', 'I', 'R', 'P', 'L', 'A', 'N', 'E', 'L', 'A', 'Q', 'A', 'C', 'X', 'Z'],
		['B', 'A', 'L', 'L', 'O', 'O', 'N', 'R', 'E', 'N', 'Y', 'X', 'K', 'H', 'R'],
		['B', 'A', 'T', 'R', 'A', 'I', 'N', 'S', 'A', 'I', 'L', 'B', 'O', 'A', 'T'],
	])

	return (
		<Stack
			direction='column'
			sx={{
				gap: '2rem',
				paddingTop: '2rem',
				paddingBottom: {
					xs: 0,
					sm: '4rem',
				},
				paddingX: '1rem',
				width: '90%',
				margin: 'auto',
				maxHeight: '65vh',
				overflowY: 'scroll',
				scrollbarWidth: 'thin',
			}}
		>
			<Box>
				<ParagraphModal margin='0'>
					Instructions: Find the words from the vocabulary list in the grid
					below.
				</ParagraphModal>
				<ParagraphModal margin='0'>
					Words can be vertical, horizontal, or diagonal.
				</ParagraphModal>

				<Box mt={2}>
					<ParagraphModal margin='0'>Circle each word you find.</ParagraphModal>
				</Box>
			</Box>

			<Grid container>
				<Grid
					item
					xs={12}
					md={4}
					display={'flex'}
					flexDirection={'column'}
					justifyContent={'center'}
				>
					{answer.map((item, index) => (
						<ListItem key={index} disablePadding>
							<ParagraphModal margin='0'>{item}</ParagraphModal>
						</ListItem>
					))}
				</Grid>
				<Grid item xs={12} md={8}>
					<Box
						sx={{
							p: 4,
							border: 5.2,
							borderColor: '#718EBF',
							borderRadius: '17.34px',
							bgcolor: '#FFF6A9',
							display: 'flex',
							alignItems: 'center',
						}}
					>
						<Grid spacing={3} display={'flex'} justifyContent={'center'}>
							{sopa.map((fila, i) => (
								<Grid container item key={i} spacing={3}>
									{fila.map((letra, j) => (
										<Grid item key={j}>
											<Box
												sx={{
													width: 15,
													height: 15,
													display: 'flex',
													alignItems: 'center',
													justifyContent: 'center',
													// border: '1px solid #000',
													fontSize: '22px',
													fontWeight: 800,
												}}
											>
												{letra}
											</Box>
										</Grid>
									))}
								</Grid>
							))}
						</Grid>
					</Box>
				</Grid>
			</Grid>
		</Stack>
	)
}
