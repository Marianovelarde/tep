import Box from '@mui/material/Box'
import Modal from '@mui/material/Modal'
import * as React from 'react'
import QuizIcon from '@mui/icons-material/Quiz'
import { MenuItem, ListItemIcon, ListItemText, Typography, Button } from '@mui/material'
import track from '../../../../../../../assets/modalMedia/A1/unit-2/exercise-9/track.mp3'
import img1 from '../../../../../../../assets/modalMedia/A1/unit-2/exercise-9/1.png'
import img2 from '../../../../../../../assets/modalMedia/A1/unit-2/exercise-9/2.png'
import img3 from '../../../../../../../assets/modalMedia/A1/unit-2/exercise-9/3.png'
import img4 from '../../../../../../../assets/modalMedia/A1/unit-2/exercise-9/4.png'
import img5 from '../../../../../../../assets/modalMedia/A1/unit-2/exercise-9/5.png'
import img6 from '../../../../../../../assets/modalMedia/A1/unit-2/exercise-9/6.png'
import img7 from '../../../../../../../assets/modalMedia/A1/unit-2/exercise-9/7.png'
import img8 from '../../../../../../../assets/modalMedia/A1/unit-2/exercise-9/8.png'
import img9 from '../../../../../../../assets/modalMedia/A1/unit-2/exercise-9/9.png'
import img10 from '../../../../../../../assets/modalMedia/A1/unit-2/exercise-9/10.png'
import img11 from '../../../../../../../assets/modalMedia/A1/unit-2/exercise-9/11.png'
import img12 from '../../../../../../../assets/modalMedia/A1/unit-2/exercise-9/12.png'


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
				<ModalExercises close={handleClose} Content={Content} exerciseTitle={'11.- Listening Exercise: Numbers and Objects'} />
			</Modal>
		</>
	)
}

export function Content() {

	const actualAnswer = {
		1: null,
		2: null,
		3: null,
		4: null,
		5: null,
		6: null,
		7: null,
		8: null,
		9: null,
		10: null,
		11: null,
		12: null,
	}
	const changeAnswer = (index, ans) => {
		actualAnswer[index] = ans.target.value		
	}
	return (
		<Box sx={{ display: 'flex', flexDirection: 'column', gap: '4rem',  paddingY:'2rem'}}>
			<Typography sx={{ fontSize: '16px', fontWeight: 400,paddingLeft:'2rem',lineHeight:'1.25rem' }}>
				Listen to a list of items in a store. Write down the number of each item mentioned.
			</Typography>
			<Box sx={{display:'flex',flexDirection:'column',alignItems:'center',gap:'4rem'}}>
				<audio controls style={{width:'35.75rem',height:'3.25rem'}} src={track}></audio>
				<Box sx={{display:'flex',flexWrap:'wrap',width:'42.5rem',justifyContent:'space-between',gap:'2.5rem'}}>
					<Box sx={{width:'8.75rem'}}>
						<img style={{width:'100%',height:'5.625rem'}} src={img1} alt="" />
						<input min='0' max='50' onChange={e=>changeAnswer(1,e)} style={{width:'100%',border:0,borderBottom:'1px solid black',outline:'none',textAlign:'center',fontSize:'1rem',fontWeight:400,fontFamily:'Montserrat'}} type="number" />
					</Box>
					<Box sx={{width:'8.75rem'}}>
						<img style={{width:'100%',height:'5.625rem'}} src={img2} alt="" />
						<input min='0' max='50' onChange={e=>changeAnswer(2,e)} style={{width:'100%',border:0,borderBottom:'1px solid black',outline:'none',textAlign:'center',fontSize:'1rem',fontWeight:400,fontFamily:'Montserrat'}} type="number" />
					</Box>
					<Box sx={{width:'8.75rem'}}>
						<img style={{width:'100%',height:'5.625rem'}} src={img3} alt="" />
						<input min='0' max='50' onChange={e=>changeAnswer(3,e)} style={{width:'100%',border:0,borderBottom:'1px solid black',outline:'none',textAlign:'center',fontSize:'1rem',fontWeight:400,fontFamily:'Montserrat'}} type="number" />
					</Box>
					<Box sx={{width:'8.75rem'}}>
						<img style={{width:'100%',height:'5.625rem'}} src={img4} alt="" />
						<input min='0' max='50' onChange={e=>changeAnswer(4,e)} style={{width:'100%',border:0,borderBottom:'1px solid black',outline:'none',textAlign:'center',fontSize:'1rem',fontWeight:400,fontFamily:'Montserrat'}} type="number" />
					</Box>
					<Box sx={{width:'8.75rem'}}>
						<img style={{width:'100%',height:'5.625rem'}} src={img5} alt="" />
						<input min='0' max='50' onChange={e=>changeAnswer(5,e)} style={{width:'100%',border:0,borderBottom:'1px solid black',outline:'none',textAlign:'center',fontSize:'1rem',fontWeight:400,fontFamily:'Montserrat'}} type="number" />
					</Box>
					<Box sx={{width:'8.75rem'}}>
						<img style={{width:'100%',height:'5.625rem'}} src={img6} alt="" />
						<input min='0' max='50' onChange={e=>changeAnswer(6,e)} style={{width:'100%',border:0,borderBottom:'1px solid black',outline:'none',textAlign:'center',fontSize:'1rem',fontWeight:400,fontFamily:'Montserrat'}} type="number" />
					</Box>
					<Box sx={{width:'8.75rem'}}>
						<img style={{width:'100%',height:'5.625rem'}} src={img7} alt="" />
						<input min='0' max='50' onChange={e=>changeAnswer(7,e)} style={{width:'100%',border:0,borderBottom:'1px solid black',outline:'none',textAlign:'center',fontSize:'1rem',fontWeight:400,fontFamily:'Montserrat'}} type="number" />
					</Box>
					<Box sx={{width:'8.75rem'}}>
						<img style={{width:'100%',height:'5.625rem'}} src={img8} alt="" />
						<input min='0' max='50' onChange={e=>changeAnswer(8,e)} style={{width:'100%',border:0,borderBottom:'1px solid black',outline:'none',textAlign:'center',fontSize:'1rem',fontWeight:400,fontFamily:'Montserrat'}} type="number" />
					</Box>
					<Box sx={{width:'8.75rem'}}>
						<img style={{width:'100%',height:'5.625rem'}} src={img9} alt="" />
						<input min='0' max='50' onChange={e=>changeAnswer(9,e)} style={{width:'100%',border:0,borderBottom:'1px solid black',outline:'none',textAlign:'center',fontSize:'1rem',fontWeight:400,fontFamily:'Montserrat'}} type="number" />
					</Box>
					<Box sx={{width:'8.75rem'}}>
						<img style={{width:'100%',height:'5.625rem'}} src={img10} alt="" />
						<input min='0' max='50' onChange={e=>changeAnswer(10,e)} style={{width:'100%',border:0,borderBottom:'1px solid black',outline:'none',textAlign:'center',fontSize:'1rem',fontWeight:400,fontFamily:'Montserrat'}} type="number" />
					</Box>
					<Box sx={{width:'8.75rem'}}>
						<img style={{width:'100%',height:'5.625rem'}} src={img11} alt="" />
						<input min='0' max='50' onChange={e=>changeAnswer(11,e)} style={{width:'100%',border:0,borderBottom:'1px solid black',outline:'none',textAlign:'center',fontSize:'1rem',fontWeight:400,fontFamily:'Montserrat'}} type="number" />
					</Box>
					<Box sx={{width:'8.75rem'}}>
						<img style={{width:'100%',height:'5.625rem'}} src={img12} alt="" />
						<input min='0' max='50' onChange={e=>changeAnswer(12,e)} style={{width:'100%',border:0,borderBottom:'1px solid black',outline:'none',textAlign:'center',fontSize:'1rem',fontWeight:400,fontFamily:'Montserrat'}} type="number" />
					</Box>
					
				</Box>
			</Box>


		</Box>
	)
}