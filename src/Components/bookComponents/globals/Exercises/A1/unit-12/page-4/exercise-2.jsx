import { useState } from 'react'
import Box from '@mui/material/Box'
import * as React from 'react'
import {Typography} from '@mui/material'
import exerciseImage from '@/assets/modalMedia/A1/unit-12/exercise2-unit-12.png';
import ModalContainer from '@/Components/ModalExercises/ModalContainer'

const formId = 'a1-u12-p4-e2'
const exerciseNum = 2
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
		<Box sx={{display:'flex',flexDirection:'column',paddingLeft:'2rem',gap:'2rem',paddingTop:'1rem',paddingBottom:'2rem'}}>
			<Typography sx={{ fontSize: '16px', fontWeight: 400,  }}>
			<b>What is Jamie inviting Alex to do?</b>
			</Typography>
    <Box sx={{ display: 'flex', flexDirection: 'row', gap: '1rem' }}>

   
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
	<Typography sx={{fontWeight:400,fontSize:'1rem',width:'24.75rem'}}>A) Go to a movie</Typography>
		<Typography sx={{fontWeight:400,fontSize:'1rem',width:'24.75rem'}}>B) Attend a space exhibition</Typography>
		<Typography sx={{fontWeight:400,fontSize:'1rem',width:'24.75rem'}}>C) Join for dinner</Typography>

      </Box>

<Box>
<img style={{ width: '14rem', height: '7rem' }} src={exerciseImage} alt="" />
</Box>
 
    </Box>
			
		</Box>
	)
}