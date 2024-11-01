import {  Stack, TextField, Typography } from '@mui/material'
import { useState } from 'react'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'
import ModalStyle from '../../../ModalStyle'
import useInput from '../../../useInput'
import exercise1 from '@/assets/modalMedia/A1/unit-11/page-2/exercise1.webp'

const formId = 'a1-u11-p2-e1'
const exerciseNum = 1
const exerciseTitle = '3.- Practice exercises'
export default function BasicModal({ exercise }) {
    const [open, setOpen] = useState(false)
    const handleClose = () => setOpen(false)
    const handleClick = () => setOpen(true)
    return (
        <>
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
        </>
    )
}
export function Content() {
	const questions = {
		1: "John and I are working on a science project, Can you help .with this project?",
		2: "My brother forgot his notebook at home, I will send the package to  .tomorrow.",
		3: "There are three new students in class today, The teacher is talking to  .",
		4: "My little sister admires our grandmother a lot, She always listens to .",
		5: "Lucy and Mark went jogging this morning, They saw . at the park",
		6: "Your friend Sarah has been misled about the meeting time, Please tell . the truth.",
		7: "There's a little mouse in the living room, The cat is chasing .",
		8: "My friends' family just moved into a new house, We gave . our old toys.",
		9: "Jack is my best friend in class, I want to sit next to .",
		10: "Our team played really well, but the crowd was distracted. They didn't notice .",
	}

	const answersList = {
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

	const [answers, changeAnswers] = useInput({ answersList })

	return (
		<Stack
			direction='column'
		>
			<ParagraphModal>
			Read each sentence and fil in the blank with the correct object pronoun based on the context provided.
				<Typography sx={{ fontWeight: 600 }}>
				Choose from 'Me, you, him, her, it, us, them'
				</Typography>
			</ParagraphModal>

			<FormPostToDB
				formId={formId}
				objectAnswers={answers}
				exerciseNum={exerciseNum}
			>
				<Stack display='flex'
					flexDirection='row'
					sx={{
						marginTop: '1rem',
						gap: '1rem',
						alignItems: 'flex-start'
					}}>
				<Stack flexDirection='column'>
					{Object.keys(questions).map((key) => (
						<ParagraphModal key={key}>
							<span style={ModalStyle.textBold}>{key}. </span>
							{questions[key].split('.')[0]}

							<TextField
								id={`standard-basic-${key}`}
								variant='standard'
								size='small'
								sx={{ margin: '0 .1rem', width: '3rem' }}
								onChange={(event) => changeAnswers(key, event.target.value)}
							/>
							{questions[key].split('.')[1]}
						</ParagraphModal>
					))}
				</Stack>
				<Stack flexDirection={'column'}>
				<img
				src={exercise1}
				alt='modalImg2'
				style={{
					width: '11rem',
					marginLeft: 'auto',
					alignItems: 'flex-start',
					borderRadius: '.5rem',
				}}
			/>
				</Stack>
				</Stack>
			</FormPostToDB>
		</Stack>
	)
}