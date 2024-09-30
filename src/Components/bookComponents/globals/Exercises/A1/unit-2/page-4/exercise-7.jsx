import * as React from 'react'
import Box from '@mui/material/Box'
import {Typography} from '@mui/material'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'

const formId = 'a1-u2-p4-e7'
const exerciseNum = '7'
const exerciseTitle = '7.- Writing exercise:'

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
		sx={{ overflow: 'hidden' }}
	/>
	)
}

export function Content() {

	const actualAnswer = {
		1: null,
		2: null,
		3: null,
		4: null,
		5: null
	}
	const changeAnswer = (index, ans) => {
		if (ans.length<1) {
			actualAnswer[index] = null	
		} else {
			actualAnswer[index] = ans	
		}
	}
	return (
		<Box sx={{ display: 'flex', flexDirection: 'column', paddingLeft: '2rem', gap: '2rem', paddingTop: '1rem', paddingBottom: '2rem' }}>
			<Typography sx={{ fontSize: '16px', fontWeight: 400 }}>
				Look around the classroom and write down five objects you see.
			</Typography>
			<Box sx={{display:'flex',flexDirection:'column',gap:'1.75rem',alignItems:'center'}}>
				<input onChange={e=>changeAnswer(1,e.target.value)} maxLength='50' type="text" style={{width:'43.5rem',border:0,outline:'none',borderBottom:'1px solid black',paddingBottom:'0.25rem',textAlign:'center',fontSize:'1rem',fontWeight:400,fontFamily:'Montserrat'}} />
				<input onChange={e=>changeAnswer(2,e.target.value)} maxLength='50' type="text" style={{width:'43.5rem',border:0,outline:'none',borderBottom:'1px solid black',paddingBottom:'0.25rem',textAlign:'center',fontSize:'1rem',fontWeight:400,fontFamily:'Montserrat'}} />
				<input onChange={e=>changeAnswer(3,e.target.value)} maxLength='50' type="text" style={{width:'43.5rem',border:0,outline:'none',borderBottom:'1px solid black',paddingBottom:'0.25rem',textAlign:'center',fontSize:'1rem',fontWeight:400,fontFamily:'Montserrat'}} />
				<input onChange={e=>changeAnswer(4,e.target.value)} maxLength='50' type="text" style={{width:'43.5rem',border:0,outline:'none',borderBottom:'1px solid black',paddingBottom:'0.25rem',textAlign:'center',fontSize:'1rem',fontWeight:400,fontFamily:'Montserrat'}} />
				<input onChange={e=>changeAnswer(5,e.target.value)} maxLength='50' type="text" style={{width:'43.5rem',border:0,outline:'none',borderBottom:'1px solid black',paddingBottom:'0.25rem',textAlign:'center',fontSize:'1rem',fontWeight:400,fontFamily:'Montserrat'}} />
			</Box>


		</Box>
	)
}