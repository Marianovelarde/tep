import Box from '@mui/material/Box'
import * as React from 'react'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import { Stack, TextField, Typography, useMediaQuery } from '@mui/material'
import img1 from '@/assets/modalMedia/A1/unit-1/exercise9/1.png'
import useInput from '../../../useInput'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'
import ModalStyle from '../../../ModalStyle'
import { useState } from 'react'

const formId = 'a1-u1-p4-e9'
const exerciseNum = 9
const exerciseTitle = '9.- Reading Activity: Comprehension Questions'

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
		1: "what is the capital of Ecuador?. .",
		2: "What is a popular Ecuadorian dish mentioned in the paragraph?. .",
		3: "What is the name of a famous monument in Quito?. .",
		4: "What do pepole in Ecuador often eat for breakfast?. .",
	}

	const answersList = {
		1: '',
		2: '',
		3: '',
		4: '',
	}
	const isMobile = useMediaQuery((theme) => theme.breakpoints.down('sm'))

	const [answers, changeAnswers] = useInput({ answersList })
	return (
		
		<FormPostToDB
				formId={formId}
				objectAnswers={answers}
				exerciseNum={exerciseNum}
				isScrollYNeeded={true}
			>
			<Typography
				sx={{
					fontSize: isMobile ? '14px' : '16px',
					fontWeight: 400,
					width: '100%',
				}}
			>
				Read a paragraph about Ecuador. Answer the questions below
			</Typography>
			<Box
				sx={{
					display: 'flex',
					flexDirection: 'column',
					alignItems: isMobile? 'flex-start' : 'center',
					gap: '1rem',
					width: isMobile ? '100%' : 'auto',
				}}
			>
				<img 
					style={{ width: isMobile ? '100%' : 'auto' }} src={img1} alt='' />
				<Typography
					sx={{
						width: isMobile ? '100%' : 'auto',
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
			

				<Stack
					sx={{
						marginTop: '1rem',
						gap: '1rem',
					}}
				>
					{Object.keys(questions).map((key) => (
						<ParagraphModal key={key}>
							<span style={ModalStyle.textBold}>{key}. </span>
							{questions[key].split('.')[0]}

							<TextField
								id={`standard-basic-${key}`}
								variant='standard'
								size='small'
								sx={{ margin: '0 .2rem'}}
								onChange={(event) => changeAnswers(key, event.target.value)}
							/>
						</ParagraphModal>
					))}
				</Stack>
			</FormPostToDB>
	)
}
