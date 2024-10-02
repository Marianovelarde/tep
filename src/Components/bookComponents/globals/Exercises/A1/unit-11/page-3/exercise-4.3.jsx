import Box from '@mui/material/Box'
import { Typography, Button, Stack } from '@mui/material'
import exercise4 from '@/assets/modalMedia/A1/unit-11/page-3/ejercicio4.webp'
import { useState } from 'react'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'

const formId = 'a1-u11-p3-e4.3'
const exerciseNum = '4.3'
const exerciseTitle = '4.3.- Reading'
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
	const [answer, setAnswer] = useState({})

	const changeAnswer = (index, ans) => {
		const arrayAnswers = {...answer}
		arrayAnswers[index] = ans
		setAnswer(arrayAnswers)
	}
	return (
		<Stack>
			<FormPostToDB
				formId={formId}
				objectAnswers={answer}
				exerciseNum={exerciseNum}
			>
				<Box sx={{ display: 'flex', flexDirection: 'column' }}>
					<Box sx={{ display: 'flex', flexDirection: 'column', rowGap: '2rem', alignItems: 'center' }}>
						<img width={'400rem'} src={exercise4} alt="Maria" />
						<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
							<Typography fontSize={'16px'} fontWeight={400}>
								<b>How many countries did Lin visit in one year?</b>
							</Typography>
							<Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-start', gap: '1rem' }}>
								<Button variant='text' onClick={() => { changeAnswer(0, '5') }} sx={{ fontSize: 'small', fontWeight: 400, bgcolor: 'white', boxShadow: 'none', color: answer[0] == '5' ? 'blue' : 'black' }}>
									(A)	5
								</Button>
								<Button variant='text' onClick={() => { changeAnswer(0, '10') }} sx={{ fontSize: 'small', fontWeight: 400, bgcolor: 'white', boxShadow: 'none', color: answer[0] == '10' ? 'blue' : 'black' }}>
									(B)	10
								</Button>
								<Button variant='text' onClick={() => { changeAnswer(0, '15') }} sx={{ fontSize: 'small', fontWeight: 400, bgcolor: 'white', boxShadow: 'none', color: answer[0] == '15' ? 'blue' : 'black' }}>
									(C)	15
								</Button>
							</Box>
						</Box>
						<Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '7rem' }}>
							<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
								<Typography>
									<b>What did Lin learn from her experience?</b>
								</Typography>
								<Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-start', gap: '1rem' }}>

									<Button variant='text' onClick={() => { changeAnswer(1, 'Music') }} sx={{ fontSize: 'small', fontWeight: 400, bgcolor: 'white', boxShadow: 'none', color: answer[1] == 'Music' ? 'blue' : 'black' }}>
										(A)	Music
									</Button>
									<Button variant='text' onClick={() => { changeAnswer(1, 'Cooking') }} sx={{ fontSize: 'small', fontWeight: 400, bgcolor: 'white', boxShadow: 'none', color: answer[1] == 'Cooking' ? 'blue' : 'black' }}>
										(B)	Cooking
									</Button>
									<Button variant='text' onClick={() => { changeAnswer(1, 'Independence and bravery') }} sx={{ fontSize: 'small', fontWeight: 400, bgcolor: 'white', boxShadow: 'none', color: answer[1] == 'Independence and bravery' ? 'blue' : 'black' }}>
										(C)	Independence and bravery
									</Button>
								</Box>
							</Box>
						</Box>
					</Box>
				</Box>
			</FormPostToDB>
		</Stack>
	)
}