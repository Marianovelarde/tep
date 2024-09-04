import Box from '@mui/material/Box'
import Modal from '@mui/material/Modal'
import * as React from 'react'
import QuizIcon from '@mui/icons-material/Quiz'
import { MenuItem, ListItemIcon, ListItemText, Typography, Button } from '@mui/material'
// import img1 from '../../../../../../../assets/modalMedia/A1/unit-2/exercise/1.png'
import ModalExercises from '@/Components/ModalExercises/ModalExercises'
import { useState } from 'react'
import { Colors } from '@/utils/Colors'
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
				<ModalExercises close={handleClose} Content={Content} exerciseTitle={'Describing a photo: saying where things are'} />
			</Modal>
		</>
	)
}

export function Content() {

	const [actualAnswer,setActualAnswer] =useState({
		1: null,
		2: null,
		3: null,
		4: null,
		5: null,
		6: null
	})
	const changeAnswer = (index, ans) => {
		const answers={...actualAnswer,[index]:ans}
		setActualAnswer(answers)		
		console.log(actualAnswer);
		
	}
	return (
		<Box sx={{ display: 'flex', flexDirection: 'column', gap: '2rem',paddingY:'2rem',overflowY:'scroll',maxHeight:'65vh' }}>
			<Typography sx={{ fontSize: '16px', fontWeight: 400, paddingLeft: '2rem' }}>
			Choose true and false
			</Typography>
			<Box sx={{display:'flex',flexDirection:'column',alignItems:'center',gap:'2rem'}}>
				<img style={{width:'43rem',height:'28.75rem'}} src='' alt="" />        
				<Box sx={{display:'flex',flexDirection:'column',alignItems:'center',gap:'1.5rem',width:'40rem'}}>
					<Box sx={{display:'flex',justifyContent:'space-between',width:'100%',alignItems:'center'}}>
						<Typography sx={{fontSize:'1rem',fontWeight:400,lineHeight:'1.25rem'}}>
							<b>1.</b> The colorful coffee table is in front of the sofa.
						</Typography>
						<Box sx={{display:'flex',gap:'0.625rem'}}>
							<Button onClick={()=>changeAnswer(1,true)} sx={{height:'1.375rem',width:'5.5rem',borderRadius:'5px',bgcolor:'#00C938',boxShadow:actualAnswer[1]==null ? 3 : (actualAnswer[1]==true && 0) }}>
								<Typography sx={{fontSize:'1rem',fontWeight:700,lineHeight:'1.25rem',color:'black'}}>True</Typography>
							</Button>
							<Button onClick={()=>changeAnswer(1,false)} sx={{height:'1.375rem',width:'5.5rem',borderRadius:'5px',bgcolor:'#FF462D',boxShadow:actualAnswer[1]==null ? 3 : actualAnswer[1]==false && 0}}>
								<Typography sx={{fontSize:'1rem',fontWeight:700,lineHeight:'1.25rem',color:'black'}}>False</Typography>
							</Button>
						</Box>
					</Box>
					<Box sx={{display:'flex',justifyContent:'space-between',width:'100%',alignItems:'center'}}>
						<Typography sx={{fontSize:'1rem',fontWeight:400,lineHeight:'1.25rem'}}>
							<b>2.</b> The large bookshelf is next to the fireplace.
						</Typography>
						<Box sx={{display:'flex',gap:'0.625rem'}}>
							<Button onClick={()=>changeAnswer(2,true)} sx={{height:'1.375rem',width:'5.5rem',borderRadius:'5px',bgcolor:'#00C938',boxShadow:actualAnswer[2]==null ? 3 : (actualAnswer[2]==true && 0) }}>
								<Typography sx={{fontSize:'1rem',fontWeight:700,lineHeight:'1.25rem',color:'black'}}>True</Typography>
							</Button>
							<Button onClick={()=>changeAnswer(2,false)} sx={{height:'1.375rem',width:'5.5rem',borderRadius:'5px',bgcolor:'#FF462D',boxShadow:actualAnswer[2]==null ? 3 : actualAnswer[2]==false && 0}}>
								<Typography sx={{fontSize:'1rem',fontWeight:700,lineHeight:'1.25rem',color:'black'}}>False</Typography>
							</Button>
						</Box>
					</Box>
					<Box sx={{display:'flex',justifyContent:'space-between',width:'100%',alignItems:'center'}}>
						<Typography sx={{fontSize:'1rem',fontWeight:400,lineHeight:'1.25rem'}}>
							<b>3.</b> The multicolored rug is under the coffee table.
						</Typography>
						<Box sx={{display:'flex',gap:'0.625rem'}}>
							<Button onClick={()=>changeAnswer(3,true)} sx={{height:'1.375rem',width:'5.5rem',borderRadius:'5px',bgcolor:'#00C938',boxShadow:actualAnswer[3]==null ? 3 : (actualAnswer[3]==true && 0) }}>
								<Typography sx={{fontSize:'1rem',fontWeight:700,lineHeight:'1.25rem',color:'black'}}>True</Typography>
							</Button>
							<Button onClick={()=>changeAnswer(3,false)} sx={{height:'1.375rem',width:'5.5rem',borderRadius:'5px',bgcolor:'#FF462D',boxShadow:actualAnswer[3]==null ? 3 : actualAnswer[3]==false && 0}}>
								<Typography sx={{fontSize:'1rem',fontWeight:700,lineHeight:'1.25rem',color:'black'}}>False</Typography>
							</Button>
						</Box>
					</Box>
					<Box sx={{display:'flex',justifyContent:'space-between',width:'100%',alignItems:'center'}}>
						<Typography sx={{fontSize:'1rem',fontWeight:400,lineHeight:'1.25rem'}}>
							<b>4.</b> The vibrant sofa is across from the fireplace.
						</Typography>
						<Box sx={{display:'flex',gap:'0.625rem'}}>
							<Button onClick={()=>changeAnswer(4,true)} sx={{height:'1.375rem',width:'5.5rem',borderRadius:'5px',bgcolor:'#00C938',boxShadow:actualAnswer[4]==null ? 3 : (actualAnswer[4]==true && 0) }}>
								<Typography sx={{fontSize:'1rem',fontWeight:700,lineHeight:'1.25rem',color:'black'}}>True</Typography>
							</Button>
							<Button onClick={()=>changeAnswer(4,false)} sx={{height:'1.375rem',width:'5.5rem',borderRadius:'5px',bgcolor:'#FF462D',boxShadow:actualAnswer[4]==null ? 3 : actualAnswer[4]==false && 0}}>
								<Typography sx={{fontSize:'1rem',fontWeight:700,lineHeight:'1.25rem',color:'black'}}>False</Typography>
							</Button>
						</Box>
					</Box>
					<Box sx={{display:'flex',justifyContent:'space-between',width:'100%',alignItems:'center'}}>
						<Typography sx={{fontSize:'1rem',fontWeight:400,lineHeight:'1.25rem'}}>
							<b>5.</b> The fireplace is to the left of the bookshelf.
						</Typography>
						<Box sx={{display:'flex',gap:'0.625rem'}}>
							<Button onClick={()=>changeAnswer(5,true)} sx={{height:'1.375rem',width:'5.5rem',borderRadius:'5px',bgcolor:'#00C938',boxShadow:actualAnswer[5]==null ? 3 : (actualAnswer[5]==true && 0) }}>
								<Typography sx={{fontSize:'1rem',fontWeight:700,lineHeight:'1.25rem',color:'black'}}>True</Typography>
							</Button>
							<Button onClick={()=>changeAnswer(5,false)} sx={{height:'1.375rem',width:'5.5rem',borderRadius:'5px',bgcolor:'#FF462D',boxShadow:actualAnswer[5]==null ? 3 : actualAnswer[5]==false && 0}}>
								<Typography sx={{fontSize:'1rem',fontWeight:700,lineHeight:'1.25rem',color:'black'}}>False</Typography>
							</Button>
						</Box>
					</Box>
					<Box sx={{display:'flex',justifyContent:'space-between',width:'100%',alignItems:'center'}}>
						<Typography sx={{fontSize:'1rem',fontWeight:400,lineHeight:'1.25rem'}}>
							<b>6.</b> The room is illuminated by sunlight coming <br/>from behind the sofa.
						</Typography>
						<Box sx={{display:'flex',gap:'0.625rem'}}>
							<Button onClick={()=>changeAnswer(6,true)} sx={{height:'1.375rem',width:'5.5rem',borderRadius:'5px',bgcolor:'#00C938',boxShadow:actualAnswer[6]==null ? 3 : (actualAnswer[6]==true && 0) }}>
								<Typography sx={{fontSize:'1rem',fontWeight:700,lineHeight:'1.25rem',color:'black'}}>True</Typography>
							</Button>
							<Button onClick={()=>changeAnswer(6,false)} sx={{height:'1.375rem',width:'5.5rem',borderRadius:'5px',bgcolor:'#FF462D',boxShadow:actualAnswer[6]==null ? 3 : actualAnswer[6]==false && 0}}>
								<Typography sx={{fontSize:'1rem',fontWeight:700,lineHeight:'1.25rem',color:'black'}}>False</Typography>
							</Button>
						</Box>
					</Box>

				</Box>
			</Box>


		</Box>
	)
}