/* eslint-disable react/no-unescaped-entities */
import { useState } from 'react'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'
import ModalExercises from '@/Components/ModalExercises/ModalExercises'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import { ModalStyle } from '../../../ModalStyle'
import Box from '@mui/material/Box'
import QuizIcon from '@mui/icons-material/Quiz'
import { Stack, Typography } from '@mui/material'
import Modal from '@mui/material/Modal'
import { MenuItem, ListItemIcon, ListItemText } from '@mui/material'

const formId = 'a1-u4-p4-e1'
const exerciseNum = 13
const exerciseTitle = '13.- Complete with the corresponding adjective'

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
				sx={{ overflow: 'hidden', maxWidth: '90vw', margin: 'auto' }}
				open={open}
				onClose={handleClose}
				aria-labelledby='modal-modal-title'
				aria-describedby='modal-modal-description'
			>
				<ModalExercises
					close={handleClose}
					Content={Content}
					exerciseTitle={exerciseTitle}
				/>
			</Modal>
		</>
	)
}

export function Content() {
	const [answers, setAnswers] = useState({
		1: '',
		2: '',
		3: '',
		4: '',
		5: '',
	})

	const handleChange = (e, index) => {
		const value = e.target.value
		setAnswers((prevAnswers) => ({
			...prevAnswers,
			[index]: value,
		}))
	}

	return (
		<Box
			sx={{ paddingLeft: '2rem', paddingTop: '1rem', paddingBottom: '2rem' }}
		>
			<FormPostToDB
				sx={{ overflow: 'hidden' }}
				formId={formId}
				objectAnswers={answers}
				exerciseNum={exerciseNum}
			>
				<ParagraphModal>
					<span
						style={{
							...ModalStyle.textBold,
							marginLeft: '.5rem',
							marginTop: '0',
						}}
					>
						kind, tall, young, cheerful, polite
					</span>
				</ParagraphModal>

				<Stack sx={{ gap: '1rem' }}>
					<ol style={{ paddingLeft: '1.5rem', margin: 0, marginTop: '1rem' }}>
						{[
							{
								id: 1,
								text: 'My sister is very',
								rest: '; she always helps me with my homework.',
							},
							{
								id: 2,
								text: 'The',
								rest: ' man offered his seat on the bus to an elderly lady.',
							},
							{
								id: 3,
								text: 'Our teacher is very',
								rest: '; her classes are always fun.',
							},
							{
								id: 4,
								text: 'My best friend is',
								rest: '; he is taller than me.',
							},
							{
								id: 5,
								text: 'The',
								rest: ' girl in my class is only 5 years old.',
							},
						].map((item) => (
							<li
								key={item.id}
								style={{
									display: 'flex',
									alignItems: 'end',
									gap: '0.25rem',
									marginBottom: '2rem',
									marginTop: '2rem',
								}}
							>
								<Typography sx={{ fontWeight: 600 }}>{item.id}.</Typography>
								<Typography sx={{ fontWeight: 400 }}>{item.text}</Typography>
								<input
									style={{
										border: '0',
										borderBottom: '1px solid black',
										outline: 'none',
										fontSize: '12px',
										width: '8rem',
										textAlign: 'center',
									}}
									type='text'
									value={answers[item.id]}
									onChange={(e) => handleChange(e, item.id)}
								/>
								<Typography sx={{ fontWeight: 400 }}>{item.rest}</Typography>
							</li>
						))}
					</ol>
				</Stack>
			</FormPostToDB>
		</Box>
	)
}
