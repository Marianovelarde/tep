import Box from '@mui/material/Box'
import Modal from '@mui/material/Modal'
import * as React from 'react'
import QuizIcon from '@mui/icons-material/Quiz'
import { MenuItem, ListItemIcon, ListItemText, Typography, Button } from '@mui/material'
<<<<<<< HEAD
import img1 from '../../../../../../../assets/modalMedia/A1/unit-1/exercise9/1.png'
=======
import img1 from '@/assets/modalMedia/A1/unit-1/exercise9/1.png'
>>>>>>> 9838cbd6d54e44f168e7a076cedd0993049add3d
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
				<ModalExercises close={handleClose} Content={Content} exerciseTitle={'9.- Reading Activity: Comprehension Questions'} />
			</Modal>
		</>
	)
}

export function Content() {

<<<<<<< HEAD
	const actualAnswer={
		'What is the capital of Ecuador?':null,
		'What is a popular Ecuadorian dish mentioned in the paragraph?':null,
		'What is the name of a famous monument in Quito?':null,
		'What do people in Ecuador often eat for breakfast?':null
	}

	const changeAnswer = (index, ans) => {
		if (ans.length == 0) {
			actualAnswer[index] = null
		} else {
			actualAnswer[index] = ans
		}				
	}
	return (
		<Box sx={{ display: 'flex', flexDirection: 'column',alignItems:'center', gap: '2rem',paddingY:'2rem',overflowY:'scroll',overflowX:'hidden',maxHeight:'60vh'}}>
			<Typography sx={{ fontSize: '1rem', fontWeight: 400, paddingLeft: '3rem',lineHeight:'1.25rem',width:'100%' }}>
=======
	return (
		<Box sx={{ display: 'flex', flexDirection: 'column',alignItems:'center', gap: '2rem',paddingTop:'1rem',paddingBottom:'2rem' }}>
			<Typography sx={{ fontSize: '16px', fontWeight: 400, paddingLeft: '2rem',width:'100%' }}>
>>>>>>> 9838cbd6d54e44f168e7a076cedd0993049add3d
			Read a paragraph about Ecuador. Answer the questions below
			</Typography>
			<Box sx={{display:'flex',flexDirection:'column',alignItems:'center',gap:'1rem',width:'33.75rem'}}>
				<img src={img1} alt="" />                  
				<Typography sx={{textAlign:'justify',fontSize:'15px',fontWeight:400,lineHeight:'1.125rem'}}>
				Ecuador is a beautiful country in South America. It is known for its rich culture and diverse landscapes. The capital of Ecuador is Quito. Quito is home to the Middle of the World Monument, marking the equator's line. In Ecuador, people often eat empanadas, a type of stuffed pastry, for breakfast. They are also fond of seafood and plantains. A popular Ecuadorian dish is ceviche, a seafood dish marinated in citrus juices.
				</Typography>
			</Box>
			<Box sx={{display:'flex',flexDirection:'column',gap:'2rem',width:'33.75rem'}}>
				<Box sx={{display:'flex',justifyContent:'space-between',alignItems:'end'}}>
					<Typography sx={{fontWeight:400,fontSize:'15px',lineHeight:'1rem',width:'16rem'}}>
						What is the capital of Ecuador?
					</Typography>
<<<<<<< HEAD
					 <input onChange={(e)=>changeAnswer('What is the capital of Ecuador?',e.target.value)} type='text' style={{width:'15.125rem',height:'1.25rem',border:0,borderBottom:'1px solid #000000',outline:'none'}}/>
=======
					 <input type='text' style={{width:'15.125rem',height:'1.25rem',border:0,borderBottom:'1px solid #000000',outline:'none'}}/>
>>>>>>> 9838cbd6d54e44f168e7a076cedd0993049add3d
				</Box>
				<Box sx={{display:'flex',justifyContent:'space-between',alignItems:'end'}}>
					<Typography sx={{fontWeight:400,fontSize:'15px',lineHeight:'1rem',width:'16rem'}}>
					What is a popular Ecuadorian dish mentioned in the paragraph? 
					</Typography>
<<<<<<< HEAD
					 <input onChange={(e)=>changeAnswer('What is a popular Ecuadorian dish mentioned in the paragraph?',e.target.value)} type='text' style={{width:'15.125rem',height:'1.25rem',border:0,borderBottom:'1px solid #000000',outline:'none'}}/>
=======
					 <input type='text' style={{width:'15.125rem',height:'1.25rem',border:0,borderBottom:'1px solid #000000',outline:'none'}}/>
>>>>>>> 9838cbd6d54e44f168e7a076cedd0993049add3d
				</Box>
				<Box sx={{display:'flex',justifyContent:'space-between',alignItems:'end'}}>
					<Typography sx={{fontWeight:400,fontSize:'15px',lineHeight:'1rem',width:'16rem'}}>
					What is the name of a famous monument in Quito? 
					</Typography>
<<<<<<< HEAD
					 <input onChange={(e)=>changeAnswer('What is the name of a famous monument in Quito?',e.target.value)} type='text' style={{width:'15.125rem',height:'1.25rem',border:0,borderBottom:'1px solid #000000',outline:'none'}}/>
=======
					 <input type='text' style={{width:'15.125rem',height:'1.25rem',border:0,borderBottom:'1px solid #000000',outline:'none'}}/>
>>>>>>> 9838cbd6d54e44f168e7a076cedd0993049add3d
				</Box>
				<Box sx={{display:'flex',justifyContent:'space-between',alignItems:'end'}}>
					<Typography sx={{fontWeight:400,fontSize:'15px',lineHeight:'1rem',width:'16rem'}}>
					What do people in Ecuador often eat for breakfast? 
					</Typography>
<<<<<<< HEAD
					 <input onChange={(e)=>changeAnswer('What do people in Ecuador often eat for breakfast?',e.target.value)} type='text' style={{width:'15.125rem',height:'1.25rem',border:0,borderBottom:'1px solid #000000',outline:'none'}}/>
=======
					 <input type='text' style={{width:'15.125rem',height:'1.25rem',border:0,borderBottom:'1px solid #000000',outline:'none'}}/>
>>>>>>> 9838cbd6d54e44f168e7a076cedd0993049add3d
				</Box>
			</Box>

		</Box>
	)
}