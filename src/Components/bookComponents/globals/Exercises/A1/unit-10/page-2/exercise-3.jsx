import Box from '@mui/material/Box'
import { Typography, TextField, styled } from '@mui/material'
import { useState } from 'react'
import ejercicio3 from '@/assets/modalMedia/A1/unit-10/exercise3-unit-10.png'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'

const formId = 'a1-u10-p2-e3'
const exerciseNum = 3
const exerciseTitle = '1.- Speak up!'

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
	}
	const [answers, setAnswers] = useState(answerList)

	const changeAnswer = (index, ans) => {
    setAnswers(prevAnswer => ({
			...prevAnswer,
			[index]: ans
		}));
	}

	return (
		<FormPostToDB
			formId={formId}
			objectAnswers={answers}
			exerciseNum={exerciseNum}
		>
			<Box
				sx={{
					display: 'flex',
					flexDirection: 'column',
					gap: '2rem',
					paddingTop: '1rem',
					paddingBottom: '2rem',
					alignItems: 'center',
					maxWidth: {xs: 'unset', md:'90vw'},
					maxHeight: '60vh',
					overflowY: 'auto',
				}}
			>
				<Typography sx={{
					fontSize: '14px',
					fontWeight: '400',
					width: '75%',
				}}>
					Fill in the blanks with the appropriate words from the word bank
				</Typography>
				<Box sx={{ 
					display: 'flex', 
					justifyContent: 'center', 
					alignItems: 'center', 
					width: {xs: '75%', sm:'65%'} 
				}}>
						<Box
							sx={{ width: '100%', marginBottom: '0.5rem' }}
							component='img'
							src={ejercicio3}
							alt='Living Room Image'
						/>
				</Box>

				{/* Pregunta 1 */}
				<StyledBox>
					<StyledText>
						<b>1.</b> Describe the living room. What furniture can you see? What
						colors are used in the room?
					</StyledText>
					<TextField
						variant='standard'
						size='small'
						sx={{ width: '100%', fontWeight: 400 }}
						onChange={(e) => changeAnswer(1, e.target.value)}
					/>
				</StyledBox>

				{/* Pregunta 2 */}
				<StyledBox>
					<StyledText>
						<b>2.</b> How do you think the view from the window might look? What
						clues can you see in the image?
					</StyledText>
					<TextField
						variant='standard'
						size='small'
						sx={{ width: '100%', fontWeight: 400 }}
						onChange={(e) => changeAnswer(2, e.target.value)}
					/>
				</StyledBox>

				{/* Pregunta 3 */}
				<StyledBox>
					<StyledText>
						<b>3.</b> What activities can you do in this living room?
					</StyledText>
					<TextField
						variant='standard'
						size='small'
						sx={{ width: '100%', fontWeight: 400 }}
						onChange={(e) => changeAnswer(3, e.target.value)}
					/>
				</StyledBox>

				{/* Pregunta 4 */}
				<StyledBox>
					<StyledText>
						<b>4.</b> Imagine cooking in the kitchen. What kitchen appliances can
						you identify?
					</StyledText>
					<TextField
						variant='standard'
						size='small'
						sx={{ width: '100%', fontWeight: 400 }}
						onChange={(e) => changeAnswer(4, e.target.value)}
					/>
				</StyledBox>

				{/* Pregunta 5 */}
				<StyledBox>
					<StyledText>
						<b>5.</b> How does this apartment make you feel? Why do you think that
						is?
					</StyledText>
					<TextField
						variant='standard'
						size='small'
						sx={{ width: '100%', fontWeight: 400 }}
						onChange={(e) => changeAnswer(5, e.target.value)}
					/>
				</StyledBox>

				{/* Pregunta 6 */}
				<StyledBox>
					<StyledText>
						<b>6.</b> Compare this modern apartment to your own living space. What
						are the similarities and differences?
					</StyledText>
					<TextField
						variant='standard'
						size='small'
						sx={{ width: '100%', fontWeight: 400 }}
						onChange={(e) => changeAnswer(6, e.target.value)}
					/>
				</StyledBox>
			</Box>
		</FormPostToDB>
	)
}

const StyledText = styled(Typography)({
	fontSize: '14px',
	fontWeight: 400
})
const StyledBox = styled(Box)({
	width: '75%',
	textAlign: 'left',
	padding: '1rem'
})