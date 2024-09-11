import Box from '@mui/material/Box'
import Modal from '@mui/material/Modal'
import * as React from 'react'
import QuizIcon from '@mui/icons-material/Quiz'
import { MenuItem, ListItemIcon, ListItemText, Typography, Button } from '@mui/material'

import ModalExercises from '@/Components/ModalExercises/ModalExercises'
import { useState } from 'react'
const style = {
	position: 'absolute',
	top: '50%',
	left: '50%',
	transform: 'translate(-50%, -50%)',
	width: 400,
	height: 400,
	bgcolor: '#164773',
	boxShadow: 24,
	padding: '20px',
}

export default function BasicModal({ exercise }) {
	// ESTO ES UN EJEMPLO
	const [open, setOpen] = React.useState(false)
	const handleClose = () => setOpen(false)
	const handleClick = () => setOpen(true)
	return (
		<>
			<MenuItem onClick={handleClick}>
				<ListItemIcon>
					<QuizIcon fontSize='small' />
				</ListItemIcon>
				<ListItemText>{exercise.title}</ListItemText>
			</MenuItem>
			<Modal
				open={open}
				onClose={handleClose}
				aria-labelledby='modal-modal-title'
				aria-describedby='modal-modal-description'
			>
				<ModalExercises close={handleClose} Content={Content} exerciseTitle={'3. Grammar Focus: it’s/it’s not'} />
			</Modal>
		</>
	)
}

export function Content() {

	const actualAnswer = {
		1: null,
		2: null
	}
	const changeAnswer = (index, ans) => {
		if (ans.length == 0) {
			actualAnswer[index] = null
		} else {
			actualAnswer[index] = ans
		}		
	}
	return (
		<Box sx={{ display: 'flex', flexDirection: 'column', gap: '2rem',paddingTop:'1rem',paddingBottom:'2rem' }}>
			<Typography sx={{ fontSize: '1rem', fontWeight: 400, paddingLeft: '2rem',lineHeight:'1.25rem' }}>
			Rewrite the sentences using 'it's not':
			</Typography>
			<Box sx={{display:'flex',gap:'3rem',flexWrap:'wrap',height:'4rem',width:'100%',justifyContent:'center'}}>
				<Box sx={{display:'flex',flexDirection:'column',gap:'2rem', alignItems:'center'}}>
					<Typography sx={{fontWeight:400,fontSize:'1rem',lineHeight:'1.25rem'}}><b>1.</b> It is a cloudy day.</Typography>
					<input onChange={e=>changeAnswer(1,e.target.value)} type="text" style={{border:0,borderBottom:'1px solid black',outline:'none',width:'8.625rem',textAlign:'center',fontSize:'1rem',fontWeight:400,fontFamily:'Montserrat'}} />
                </Box>
                <Box sx={{display:'flex',flexDirection:'column',gap:'2rem', alignItems:'center'}}>
					<Typography sx={{fontWeight:400,fontSize:'1rem',lineHeight:'1.25rem'}}><b>2.</b> It is my jacket.</Typography>
					<input onChange={e=>changeAnswer(2,e.target.value)} type="text" style={{border:0,borderBottom:'1px solid black',outline:'none',width:'8.625rem',textAlign:'center',fontSize:'1rem',fontWeight:400,fontFamily:'Montserrat'}} />
                </Box>
			</Box>                    


		</Box>
	)
}