import Box from '@mui/material/Box'
import { Typography, Button, Stack } from '@mui/material'
import exercise3 from '@/assets/modalMedia/A1/unit-11/page-3/ejercicio3.webp'
import { useState } from 'react'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'

const formId = 'a1-u11-p3-e4.2'
const exerciseNum = '4.2'
const exerciseTitle = '4.2.- Reading'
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
						<img width={'400rem'} src={exercise3} alt="Maria" />
						<Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '7rem' }}>

							<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
								<Typography>
									<b>What did Alex's band win in 2008?</b>
								</Typography>
								<Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-start', gap: '1rem' }}>

									<Button variant='text' onClick={() => { changeAnswer(0, 'A trip to Thailand') }} sx={{ fontSize: 'small', fontWeight: 400, bgcolor: 'white', boxShadow: 'none', color: answer[0] == 'A trip to Thailand' ? 'blue' : 'black' }}>
										(A)	A trip to Thailand
									</Button>
									<Button variant='text' onClick={() => { changeAnswer(0, 'A music competition') }} sx={{ fontSize: 'small', fontWeight: 400, bgcolor: 'white', boxShadow: 'none', color: answer[0] == 'A music competition' ? 'blue' : 'black' }}>
										(B)	A music competition
									</Button>
									<Button variant='text' onClick={() => { changeAnswer(0, 'A chance to record an album') }} sx={{ fontSize: 'small', fontWeight: 400, bgcolor: 'white', boxShadow: 'none', color: answer[0] == 'A chance to record an album' ? 'blue' : 'black' }}>
										(C)	A chance to record an album
									</Button>
								</Box>
							</Box>
							
						</Box>
						<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
								<Typography fontSize={'15px'} fontWeight={400} textAlign={'center'}>
									<b> When did Alex achieve his dream?</b>
								</Typography>
								<Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-start', gap: '1rem' }}>
									<Button variant='text' onClick={() => { changeAnswer(1, 'In 2008') }} sx={{ fontSize: 'small', fontWeight: 400, bgcolor: 'white', boxShadow: 'none', color: answer[1] == 'In 2008' ? 'blue' : 'black' }}>
										(A)	In 2008
									</Button>
									<Button variant='text' onClick={() => { changeAnswer(1, 'In 2015') }} sx={{ fontSize: 'small', fontWeight: 400, bgcolor: 'white', boxShadow: 'none', color: answer[1] == 'In 2015' ? 'blue' : 'black' }}>
										(B)	In 2015
									</Button>
									<Button variant='text' onClick={() => { changeAnswer(1, 'When he was 15') }} sx={{ fontSize: 'small', fontWeight: 400, bgcolor: 'white', boxShadow: 'none', color: answer[1] == 'When he was 15' ? 'blue' : 'black' }}>
										(C)	When he was 15
									</Button>
								</Box>
							</Box>
					</Box>
				</Box>
			</FormPostToDB>
		</Stack>
	)
}