import Box from '@mui/material/Box'
import * as React from 'react'
// import img1 from '../../../../../../../assets/modalImages/unit1_exercise2_1.png'

import { useState } from 'react'
import SpeakUp from '@/assets/modalMedia/A1/unit-7/page-2/SpeakUp.svg'
import AudioPlayer from '@/Components/bookComponents/globals/AudioPlayer'
import audio from '@/assets/modalMedia/A1/unit-7/audio/Unit_7_Track_14.mp3'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'

const formId = 'a1-u7-p1-e2'
const exerciseNum = 2
const exerciseTitle ='2.- Speak up!'

export default function BasicModal({ exercise }) {
	
	const [open, setOpen] = React.useState(false)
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

	const [answer, setAnswer] = useState([])

	const changeAnswer = (index, ans) => {
		const arrayAnswers = [...answer]
		arrayAnswers[index] = ans
		setAnswer(arrayAnswers)
	}
	return (
		<Box sx={{ display: 'flex', flexDirection: 'column', gap: '2rem', paddingTop: '1rem', paddingBottom: '2rem', justifyContent: 'center', alignItems: 'center' }}>
			<Box sx={{ justifyContent: 'center', alignItems: 'center', width: '100%' }}>
				<Box sx={{display: 'flex'}}>
					<Box sx={{ width: '100%', height: '18rem' }} component="img" src={SpeakUp} alt="" />
				</Box>
				<AudioPlayer archive={audio} />
			</Box>
		</Box>



	)
}