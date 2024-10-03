import { useState } from 'react'
import { Typography, Stack, Box, TextField } from '@mui/material'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import smallTown from '/modals/unit-5/small-town.png'

const formId = 'a1-u5-p3-e5'
const exerciseNum = 5
const exerciseTitle = '6.- Reading Activity: Short Passage on a Town'

export default function BasicModal({ exercise }) {
	const [open, setOpen] = useState(false)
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
		/>
	)
}

const Content = () => {
	const items = {
		1: 'What is the town famous for?',
		2: 'How many schools are there?',
	}

	const [answers, setAnswers] = useState({
		1: '',
		2: '',
	})

	const handleChange = (event, index) => {
		const value = event.target.value
		setAnswers((prevAnswers) => ({
			...prevAnswers,
			[index]: value,
		}))
	}

	return (
		<>
			<ParagraphModal>Read about a small town and answer:</ParagraphModal>
			<Stack
				spacing={2}
				sx={{
					padding: '0 60px 30px 60px',
					maxHeight: 'calc(100vh - 300px)',
					overflowY: 'auto',
					marginTop: '30px',
					
				}}
			>
				<Box
					sx={{
						padding: '20px',
						paddingBottom: '5px',
						backgroundColor: '#d9e8ff',
						borderRadius: '20px',
						display: 'flex',
						flexDirection: 'column',
						gap: '10px',
						maxWidth: '575px',
						justifyContent: 'center',
						alignItems: 'center',
						margin: '0 auto',
					}}
				>
					<Box
						component='img'
						src={smallTown}
						alt='Small town'
						sx={{ width: '100%', height: '200px' }}
					/>

					<ParagraphModal>
						Welcome to Green Valley, a small and quiet town in the countryside.
						Green Valley is famous for its beautiful nature. There are many
						trees and a big lake where people can fish and swim. The town has a
						long history and a famous old church that is 100 years old. In Green
						Valley, there are two schools. One is near the church, and the other
						is by the lake. People in Green Valley are friendly and they like to
						help each other. Every year, many tourists come to see the nature
						and the old church.
					</ParagraphModal>
				</Box>

				{/*  preguntas y respuestas */}
				<FormPostToDB
					isScrollYNeeded={false}
					formId={formId}
					objectAnswers={answers}
					exerciseNum={exerciseNum}
				>
					<form>
						<Stack spacing={4}>
							{Object.keys(items).map((key) => (
								<Box key={key}>
									<Typography>
										<strong>{key}.</strong> {items[key]}
									</Typography>
									<TextField
										fullWidth
										variant='standard'
										value={answers[key] || ''}
										onChange={(event) => handleChange(event, key)}
									/>
								</Box>
							))}
						</Stack>
					</form>
				</FormPostToDB>
			</Stack>
		</>
	)
}
