import Box from '@mui/material/Box'
import { Typography, Button, Stack } from '@mui/material'
import exercise2 from '@/assets/modalMedia/A1/unit-11/page-3/ejercicio2.webp'

import { useState } from 'react'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'

const formId = 'a1-u11-p3-e1'
const exerciseNum = 2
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
	const [answer, setAnswer] = useState([])

	const changeAnswer = (index, ans) => {
		const arrayAnswers = [...answer]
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
				<img width={'400rem'} src={exercise2} alt="Maria" />
				<Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '7rem' }}>
					
					<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '1rem' }}>
						<Typography>
							<b>What did Maria do in 2012?</b>
						</Typography>
						<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '1rem' }}>

							<Button variant='text' onClick={() => { changeAnswer(1, 'Started working as a teacher') }} sx={{ fontSize:'small', fontWeight: 400, bgcolor: 'white', boxShadow: 'none', color: answer[1] == 'Started working as a teacher' ? 'blue' : 'black' }}>
								(A)	Started working as a teacher
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(1, 'Graduated from the University') }} sx={{ fontSize:'small', fontWeight: 400, bgcolor: 'white', boxShadow: 'none', color: answer[1] == 'Graduated from the University' ? 'blue' : 'black' }}>
								(B)	Graduated from the University
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(1, 'Traveled to Thailand') }} sx={{ fontSize:'small', fontWeight: 400, bgcolor: 'white', boxShadow: 'none', color: answer[1] == 'Traveled to Thailand' ? 'blue' : 'black' }}>
								(C)	Traveled to Thailand
							</Button>
						</Box>
					</Box>
					<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '1rem' }}>
						<Typography fontSize={'16px'} fontWeight={400}>
							<b>Where did Maria go
								<br /> when she was 18?</b>
						</Typography>
						<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '1rem' }}>
							<Button variant='text' onClick={() => { changeAnswer(0, 'Thailand') }} sx={{ fontSize:'small', fontWeight: 400, bgcolor: 'white', boxShadow: 'none', color: answer[0] == 'Thailand' ? 'blue' : 'black' }}>
								(A)	Thailand
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(0, 'Barcelona') }} sx={{ fontSize:'small', fontWeight: 400, bgcolor: 'white', boxShadow: 'none', color: answer[0] == 'Barcelona' ? 'blue' : 'black' }}>
								(B)	Barcelona
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(0, 'A small village') }} sx={{ fontSize:'small', fontWeight: 400, bgcolor: 'white', boxShadow: 'none', color: answer[0] == 'A small village' ? 'blue' : 'black' }}>
								(C)	A small village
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