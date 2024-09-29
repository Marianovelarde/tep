import * as React from 'react'
import { useState } from 'react'
import Box from '@mui/material/Box'
import {Typography} from '@mui/material'
import exerciseImage from '@/assets/modalMedia/A1/unit-12/exercise4-unit-12.png';
import ModalContainer from '@/Components/ModalExercises/ModalContainer'

const formId = 'a1-u12-p5-e4'
const exerciseNum = 4
const exerciseTitle = '5.- Word power'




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

	const changeAnswer = (index,ans) =>{
		const arrayAnswers=[...answer]
		arrayAnswers[index]=ans
		setAnswer(arrayAnswers)
	}
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', paddingLeft: '2rem', gap: '2rem', paddingTop: '1rem', paddingBottom: '2rem' }}>
      <Typography sx={{ fontSize: '16px', fontWeight: 400 }}>
        <b>What can you learn in Chef Anna's class?</b>
      </Typography>
      <Box sx={{ display: 'flex', flexDirection: 'row', gap: '1.5rem' }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <Typography sx={{ fontWeight: 400, fontSize: '1rem', width: '24.75rem' }}>A) How to speak Italian</Typography>
          <Typography sx={{ fontWeight: 400, fontSize: '1rem', width: '24.75rem' }}>B) How to prepare Italian dishes</Typography>
          <Typography sx={{ fontWeight: 400, fontSize: '1rem', width: '24.75rem' }}>C) How to write Italian recipes</Typography>
        </Box>
        <Box>
          <img style={{ width: '15rem', height: '8rem' }} src={exerciseImage} alt="Exercise Image" />
        </Box>
      </Box>
    </Box>
  )
}
