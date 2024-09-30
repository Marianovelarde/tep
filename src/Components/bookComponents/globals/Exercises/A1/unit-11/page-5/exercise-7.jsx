import Box from '@mui/material/Box'
import { useState } from 'react'
import AudioPlayer from '@/Components/bookComponents/globals/AudioPlayer'
import audioModal from '@/assets/modalMedia/A1/unit-11/page-5/Unit 11 Track 23.mp3'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import { Button, Stack, Typography } from '@mui/material'
import modalImg7 from '@/assets/modalMedia/A1/unit-11/page-5/ejercicio7.webp'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'

const formId = 'a1-u11-p5-e7'
const exerciseNum = 7
const exerciseTitle = '7.- Listening'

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
	const [answer, setAnswer] = useState([])

	const changeAnswer = (index, ans) => {
		const arrayAnswers = [...answer]
		arrayAnswers[index] = ans
		setAnswer(arrayAnswers)
	}
	return (
		<>
			<ParagraphModal >
				Listening to Descriptions of occupations
			</ParagraphModal>
			<Stack>
				<FormPostToDB
					formId={formId}
					objectAnswers={answer}
					exerciseNum={exerciseNum}>

					<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
						<Box>
							<Box component="img" src={modalImg7} alt='modalImg2' sx={{
								width: {
									xs: '22rem',
									sm: '25rem',
									md: '30rem',
									xl: '35rem'
								}
							}} />
							<AudioPlayer archive={audioModal} />
						</Box>
						<Box sx={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
							<Box >
								<Box>
									<Typography sx={{ fontSize: '16px', fontWeight: 400 }}>
										<b>1.What is this person's job?</b>
									</Typography>
									<Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-start', gap: '1.5rem' }}>
										<Button variant='text' onClick={() => { changeAnswer(0, 'Doctor') }} sx={{ fontSize: 'small', fontWeight: 400, bgcolor: 'white', boxShadow: 'none', color: answer[0] == 'Doctor' ? 'blue' : 'black' }}>
											(A)	Doctor
										</Button>
										<Button variant='text' onClick={() => { changeAnswer(0, 'Teacher') }} sx={{ fontSize: 'small', fontWeight: 400, bgcolor: 'white', boxShadow: 'none', color: answer[0] == 'Teacher' ? 'blue' : 'black' }}>
											(B)	Teacher
										</Button>
										<Button variant='text' onClick={() => { changeAnswer(0, 'Chef') }} sx={{ fontSize: 'small', fontWeight: 400, bgcolor: 'white', boxShadow: 'none', color: answer[0] == 'Chef' ? 'blue' : 'black' }}>
											(C)	Chef
										</Button>
									</Box>
								</Box>
							</Box>
							<Box>
								<Typography sx={{ fontSize: '16px', fontWeight: 400 }}>
									<b>2.What is this person's job?</b>
								</Typography>
								<Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-start', gap: '1.5rem' }}>
									<Button variant='text' onClick={() => { changeAnswer(1, 'Nurse') }} sx={{ fontSize: 'small', fontWeight: 400, bgcolor: 'white', boxShadow: 'none', color: answer[1] == 'Nurse' ? 'blue' : 'black' }}>
										(A)	Nurse
									</Button>
									<Button variant='text' onClick={() => { changeAnswer(1, 'Police Officer') }} sx={{ fontSize: 'small', fontWeight: 400, bgcolor: 'white', boxShadow: 'none', color: answer[1] == 'Police Officer' ? 'blue' : 'black' }}>
										(B)	Police Officer
									</Button>
									<Button variant='text' onClick={() => { changeAnswer(1, 'Bus Driver') }} sx={{ fontSize: 'small', fontWeight: 400, bgcolor: 'white', boxShadow: 'none', color: answer[1] == 'Bus Driver' ? 'blue' : 'black' }}>
										(C)	Bus Driver
									</Button>
								</Box>
							</Box>
							<Box>
								<Typography sx={{ fontSize: '16px', fontWeight: 400 }}>
									<b>3.What is this person's job?</b>
								</Typography>
								<Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-start', gap: '1.5rem' }}>
									<Button variant='text' onClick={() => { changeAnswer(2, 'Waiter') }} sx={{ fontSize: 'small', fontWeight: 400, bgcolor: 'white', boxShadow: 'none', color: answer[2] == 'Waiter' ? 'blue' : 'black' }}>
										(A)	Waiter
									</Button>
									<Button variant='text' onClick={() => { changeAnswer(2, 'Chef') }} sx={{ fontSize: 'small', fontWeight: 400, bgcolor: 'white', boxShadow: 'none', color: answer[2] == 'Chef' ? 'blue' : 'black' }}>
										(B)	Chef
									</Button>
									<Button variant='text' onClick={() => { changeAnswer(2, 'Farmer') }} sx={{ fontSize: 'small', fontWeight: 400, bgcolor: 'white', boxShadow: 'none', color: answer[2] == 'Farmer' ? 'blue' : 'black' }}>
										(C)	Farmer
									</Button>
								</Box>
							</Box>
						</Box>
					</Box>
				</FormPostToDB>
			</Stack>
		</>
	)
}