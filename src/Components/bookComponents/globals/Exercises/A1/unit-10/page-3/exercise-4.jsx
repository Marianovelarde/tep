import Box from '@mui/material/Box'
import {Typography, TextField } from '@mui/material'
import { useState } from 'react'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'

const formId = 'a1-u10-p3-e4'
const exerciseNum = 4
const exerciseTitle = '5.- Grammar Focus'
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

export function Content() {
	const answerList = {
		1: '',
		2: '',
		3: '',
		4: '',
		5: '',
		6: '',
		7: '',
		8: '',
		9: '',
		10: '',
	}
	const [answers, setAnswers] = useState(answerList)

	const changeAnswer = (index, ans) => {
    setAnswers(prevAnswer => ({
			...prevAnswer,
			[index]: ans
		}));
	}

	const questions = [
		{ id: 1, text: "I", verb: "(sit) on the sofa right now." },
		{ id: 2, text: "He", verb: "(read) a book in his bedroom." },
		{ id: 3, text: "They", verb: "(eat) dinner in the dining room." },
		{ id: 4, text: "She", verb: "(take) a bath in the bathroom." },
		{ id: 5, text: "We", verb: "(study) at the kitchen table." },
		{ id: 6, text: "My brother", verb: "(play) video games in the living room." },
		{ id: 7, text: "The cat", verb: "(sleep) under the bed." },
		{ id: 8, text: "You", verb: "(watch) television in the living room." },
		{ id: 9, text: "It", verb: "(rain) outside right now." },
		{ id: 10, text: "My parents", verb: "(talk) in their bedroom." }
	];

	return (
		<FormPostToDB
			formId={formId}
			objectAnswers={answers}
			exerciseNum={exerciseNum}
		>
			<Box sx={{
						display: 'flex',
						flexDirection: 'column',
						gap: '2rem',
						paddingTop: '1rem',
						alignItems: 'center',
						maxWidth: {xs: 'unset', md:'90vw'},
						maxHeight: '60vh',
						overflowY: 'auto',
			}}>
				<Typography
					sx={{
							fontSize: '14px',
							fontWeight: '400',
							width: '75%',
							marginY:'1rem'
					}}
				>
						Fill in the blanks with the correct form of the present continuous tense of the verbs in brackets.
				</Typography>

				{questions.map((question) => (
					<Box key={question.id} sx={{ width: '75%', textAlign: 'left' }}>
						<Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
							<b>{question.id}.</b> {question.text} 
							<TextField
								variant="standard"
								size="small"
								sx={{ 
									width: 200, 
									fontWeight: 400, 
									marginX: '0.5rem',
									transform: 'translateY(-0.2rem)'
								}}
								onChange={(e) => changeAnswer(question.id, e.target.value)}
							/> {question.verb}
						</Typography>
					</Box>
				))}
			</Box>
		</FormPostToDB>
	);
}
