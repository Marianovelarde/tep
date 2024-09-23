/* eslint-disable react/no-unescaped-entities */
import Box from '@mui/material/Box'
import { Stack, Typography } from '@mui/material'
import { useState } from 'react'
import modalImg10 from '@/assets/modalMedia/A1/unit-4/page-5/modal-10.png'

import Modal from '@mui/material/Modal'
import QuizIcon from '@mui/icons-material/Quiz'
import { MenuItem, ListItemIcon, ListItemText } from '@mui/material'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'
import ModalExercises from '@/Components/ModalExercises/ModalExercises'

const formId = 'a1-u4-p5-e10' // ID único para el formulario.
const exerciseNum = 10 // Número del ejercicio.
const exerciseTitle =
	'10.- Fill in the blank with the corresponding family member' // Título del ejercicio.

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
		<Box sx={{ overflow: 'hidden', padding: '1rem' }}>
			<FormPostToDB
			sx={{ overflow: 'hidden'}}
				formId={formId}
				objectAnswers={answers}
				exerciseNum={exerciseNum}
			>
				<Stack
					sx={{
						flexDirection: {
							xs: 'column',
							sm: 'row',
						},
						width: '100%',
						justifyContent: 'space-between',
						alignSelf: 'center',
						gap: '1.2rem',
						overflow: 'hidden',
					}}
				>
					<Box sx={{ width: '100%', paddingRight: '1rem', marginLeft: '0', marginTop: '1rem' }}>
						<ol style={{ paddingLeft: '1rem' }}>
							{[
								{ id: 1, text: 'The daughter of my aunt is my' },
								{ id: 2, text: 'The husband of my mother is my' },
								{ id: 3, text: "The wife of my father's son is my" },
								{ id: 4, text: 'The children of my uncle are my' },
								{ id: 5, text: 'The sister of my father is my' },
							].map((item) => (
								<li
									key={item.id}
									style={{
										display: 'flex',
										alignItems: 'center',
										marginBottom: '3.2rem',
									}}
								>
									<Typography sx={{ fontWeight: 600, marginRight: '0.5rem' }}>
										{item.id}.
									</Typography>
									<Typography
										sx={{
											fontWeight: 400,
											lineHeight: '0.92rem',
											flexGrow: 1,
											marginRight: '0',
											fontSize: '15px',
											paddingRight: '0',
										}}
									>
										{item.text}
									</Typography>
									<input
										style={{
											border: '0',
											borderBottom: '1px solid black',
											outline: 'none',
											fontSize: '12px',
											width: '9.5rem',
										}}
										type='text'
										value={answers[item.id]}
										onChange={(e) => handleChange(e, item.id)}
									/>
									<Typography sx={{ fontWeight: 400, marginLeft: '-0.10rem' }}>
										.
									</Typography>
								</li>
							))}
						</ol>
					</Box>

					<Box
						sx={{
							width: {
								xs: '90%',
								sm: '379px',
							},
							margin: 'auto',
							marginRight: '0',
							overflow: 'hidden',
							display: 'block',
						}}
					>
						<img src={modalImg10} alt='modal' width='100%' />
					</Box>
				</Stack>
			</FormPostToDB>
		</Box>
	)
}
