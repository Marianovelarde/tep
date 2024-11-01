import Box from '@mui/material/Box'
import { Typography, TextField, styled } from '@mui/material'
import { useState } from 'react'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'

const formId = 'a1-u10-p2-e2'
const exerciseNum = 2
const exerciseTitle = '3.- Fill in the blanks activity'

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
		11: '',
		12: '',
	}
	const [answers, setAnswers] = useState(answerList)


	const changeAnswer = (index, ans) => {
    setAnswers(prevAnswer => ({
			...prevAnswer,
			[index]: ans
		}));
	}

	const textStyled = {
		fontSize: '14px',
		fontWeight: 400,
		marginY: '0.3rem',
	}
	const textFieldStyle = {
		width: '120px',
		fontWeight: 400,
		transform: 'translateY(-3px)',
		marginX: '0.5rem',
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
					gap: '1.5rem',
					paddingTop: '1rem',
					paddingBottom: '2rem',
					alignItems: 'center',
					maxWidth: {xs: 'unset', md:'90vw'},
					maxHeight: '60vh',
					overflowY: 'auto',
				}}
			>
				{/* Título del ejercicio */}
				<Typography
					sx={{
						fontSize: '14px',
						fontWeight: '400',
						width: '75%',
					}}
				>
					Fill in the blanks with the appropriate words from the word bank
				</Typography>

				{/* Lista de palabras */}
				<Box sx={{ 
					width: {xs: '75%', md: '60%'}, 
					display: 'flex', 
					justifyContent: 'center',
					fontWeight: '700',
					flexWrap: 'wrap',
					gap: '0.5rem',
				}}>
					{/* se colocan aparte las | para que se ajusten con el gap */}
					<StyledTextWords>1. Apartment</StyledTextWords>
					<StyledTextWords>|</StyledTextWords>
					<StyledTextWords> 2. Sofa</StyledTextWords>
					<StyledTextWords>|</StyledTextWords>
					<StyledTextWords> 3. Coffee Table</StyledTextWords>
					<StyledTextWords>|</StyledTextWords>
					<StyledTextWords> 4. Window</StyledTextWords>
					<StyledTextWords>|</StyledTextWords>
					<StyledTextWords> 5. Living Room</StyledTextWords>
					<StyledTextWords>|</StyledTextWords>
					<StyledTextWords> 6. Bed</StyledTextWords>
					<StyledTextWords>|</StyledTextWords>
					<StyledTextWords> 7. Bedroom</StyledTextWords>
					<StyledTextWords>|</StyledTextWords>
					<StyledTextWords> 8. Next to</StyledTextWords>
					<StyledTextWords>|</StyledTextWords>
					<StyledTextWords> 9. Wardrobe</StyledTextWords>
					<StyledTextWords>|</StyledTextWords>
					<StyledTextWords> 10. Under</StyledTextWords>
					

				</Box>

				{/* Preguntas con espacios en blanco */}
				<Box sx={{ width: '75%', textAlign: 'left', padding: '1rem' }}>
					<Typography sx={textStyled}>
						<b>1.</b> I have a cozy
						<TextField
							variant='standard'
							size='small'
							sx={textFieldStyle}
							onChange={(event) => changeAnswer(1, event.target.value)}
						/>
						with a great view of the city.
					</Typography>
					<Typography sx={textStyled}>
						<b>2.</b> In the
						<TextField
							variant='standard'
							size='small'
							sx={textFieldStyle}
							onChange={(event) => changeAnswer(2, event.target.value)}
						/>
						, there's a comfortable
						<TextField
							variant='standard'
							size='small'
							sx={textFieldStyle}
							onChange={(event) => changeAnswer(3, event.target.value)}
						/>
						where I like to read.
					</Typography>
					<Typography sx={textStyled}>
						<b>3.</b> I put my magazines on the
						<TextField
							variant='standard'
							size='small'
							sx={textFieldStyle}
							onChange={(event) => changeAnswer(4, event.target.value)}
						/>
						<TextField
							variant='standard'
							size='small'
							sx={textFieldStyle}
							onChange={(event) => changeAnswer(5, event.target.value)}
						/>
						sofa.
					</Typography>
					<Typography sx={textStyled}>
						<b>4.</b> My
						<TextField
							variant='standard'
							size='small'
							sx={textFieldStyle}
							onChange={(event) => changeAnswer(6, event.target.value)}
						/>
						has a large
						<TextField
							variant='standard'
							size='small'
							sx={textFieldStyle}
							onChange={(event) => changeAnswer(7, event.target.value)}
						/>
						that lets in plenty of sunlight.
					</Typography>
					<Typography sx={textStyled}>
						<b>5.</b> I placed my new
						<TextField
							variant='standard'
							size='small'
							sx={textFieldStyle}
							onChange={(event) => changeAnswer(8, event.target.value)}
						/>
						<TextField
							variant='standard'
							size='small'
							sx={textFieldStyle}
							onChange={(event) => changeAnswer(9, event.target.value)}
						/>
						the bedside table in my
						<TextField
							variant='standard'
							size='small'
							sx={textFieldStyle}
							onChange={(event) => changeAnswer(10, event.target.value)}

						/>
						.
					</Typography>
					<Typography sx={textStyled}>
						<b>6.</b> There is a spacious
						<TextField
							variant='standard'
							size='small'
							sx={textFieldStyle}
							onChange={(event) => changeAnswer(11, event.target.value)}
						/>
						for clothes
						<TextField
							variant='standard'
							size='small'
							sx={textFieldStyle}
							onChange={(event) => changeAnswer(12, event.target.value)}
						/>
						my bed.
					</Typography>
				</Box>
			</Box>
		</FormPostToDB>
	)
}

const StyledTextWords = styled(Typography)({
	fontSize: '13px',
})