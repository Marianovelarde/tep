import Box from '@mui/material/Box'
import Modal from '@mui/material/Modal'
import * as React from 'react'
import QuizIcon from '@mui/icons-material/Quiz'
import { MenuItem, ListItemIcon, ListItemText, Typography, Button } from '@mui/material'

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
				<ModalExercises close={handleClose} Content={Content} exerciseTitle={'6. Possessions and Common Objects'} />
			</Modal>
		</>
	)
}

export function Content() {

	const [answer, setAnswer] = useState([])
	const items = [
		'Stapler',
		'Blackboard',
		'Desk',
		'Printer',
		'Pencil',
		'Whiteboard Marker',
		'Computer',
		'Globe',
		'Scissors',
		'Calculator',
		'Bookshelf',
		'Eraser',
		'Notebook',
		'Projector',
		'Paper Clips']
	const changeAnswer = (index, ans) => {
		const arrayAnswers = [...answer]
		arrayAnswers[index] = ans
		setAnswer(arrayAnswers)
	}
	return (
		<Box sx={{ display: 'flex', flexDirection: 'column', gap: '2rem', paddingY: '2rem' }}>
			<Typography sx={{ fontSize: '1rem', fontWeight: 400, paddingLeft: '2rem', lineHeight: '1.25rem' }}>
				Place each word under either "Office Objects" or "Classroom Objects". Some words may fit into both categories.
			</Typography>
			<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3rem' }}>
				<table style={{ height: '15rem', width: '35rem', border: '1px solid #8988AA', borderCollapse: 'collapse' }}>
					<thead style={{ height: '2.5rem' }}>
						<tr>
							<th style={{ width: '50%', backgroundColor: '#164773', color: 'white', fontSize: '14px', fontFamily: 'Inter', fontWeight: 700, textAlign: 'start', paddingLeft: '0.75rem' }}>Office objects</th>
							<th style={{ width: '50%', backgroundColor: '#164773', color: 'white', fontSize: '14px', fontFamily: 'Inter', fontWeight: 700, textAlign: 'start', paddingLeft: '0.75rem' }}>Classroom objects</th>
						</tr>
					</thead>
					<tbody style={{ height: '12.5rem' }}>
						<tr>
							<td style={{ border: '1px solid #8988AA' }}></td>
							<td style={{ border: '1px solid #8988AA' }}></td>
						</tr>
						<tr >
							<td style={{ border: '1px solid #8988AA' }}></td>
							<td style={{ border: '1px solid #8988AA' }}></td>
						</tr>
						<tr>
							<td style={{ border: '1px solid #8988AA' }}></td>
							<td style={{ border: '1px solid #8988AA' }}></td>
						</tr>
						<tr style={{ border: '1px solid #8988AA' }}>
							<td style={{ border: '1px solid #8988AA' }}></td>
							<td style={{ border: '1px solid #8988AA' }}></td>
						</tr>
						<tr>
							<td style={{ border: '1px solid #8988AA' }}></td>
							<td style={{ border: '1px solid #8988AA' }}></td>
						</tr>
					</tbody>
				</table>


				<Box sx={{ display:'flex',flexWrap:'wrap',rowGap:'1rem',columnGap:'3rem',justifyContent:'center',width:'60vw'}}>
					{items.map((item, index) => (
						<Button key={index} variant='text' sx={{ padding: 0 }}>
							<Typography sx={{ fontSize: '1rem', fontWeight: 700, color: 'black' }}>
								{index + 1}. {item}
							</Typography>
						</Button>
					)
					)}
				</Box>

			</Box>

		</Box>
	)
}