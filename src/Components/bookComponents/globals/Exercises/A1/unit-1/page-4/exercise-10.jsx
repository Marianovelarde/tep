import Box from '@mui/material/Box'
import Modal from '@mui/material/Modal'
import * as React from 'react'
import QuizIcon from '@mui/icons-material/Quiz'
import { MenuItem, ListItemIcon, ListItemText, Typography, Button } from '@mui/material'
import track from '../../../../../../../assets/modalMedia/A1/unit-1/exercise10/track.mp3'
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
				<ModalExercises close={handleClose} Content={Content} exerciseTitle={'10.- Listening Exercise: Identify Nationalities'} />
			</Modal>
		</>
	)
}

export function Content() {

	const actualAnswer={
		1:null,
		2:null,
		3:null,
		4:null
	}

	const changeAnswer = (index, ans) => {
		if (ans.length == 0) {
			actualAnswer[index] = null
		} else {
			actualAnswer[index] = ans
		}						
	}
	return (
<<<<<<< HEAD
		<Box sx={{ display: 'flex', flexDirection: 'column', gap: '2rem', paddingY:'2rem'}}>
			<Typography sx={{ fontSize: '1rem', fontWeight: 400, paddingLeft: '2rem',lineHeight:'1.25rem' }}>
				Listen to audio clips of people introducing themselves. Write down their nationalities.
			</Typography>
			
			<Box sx={{display:'flex',flexDirection:'column',gap:'5rem',alignItems:'center'}}>
				<Box sx={{display:'flex',gap:'9rem'}}>
					<Box sx={{display:'flex',flexDirection:'column',gap:'3rem',width:'19.25rem'}}>
						<audio controls style={{width:'100%',height:'3.25rem'}} src={track}></audio>
=======
		<Box sx={{ display: 'flex', flexDirection: 'column', gap: '2rem', paddingTop: '1rem', paddingBottom: '2rem' }}>
			<Typography sx={{ fontSize: '16px', fontWeight: 400, paddingLeft: '2rem', width: '100%' }}>
				Listen to audio clips of people introducing themselves. Write down their nationalities.
			</Typography>
			
			<Box sx={{display:'flex',flexDirection:'column',gap:'5rem'}}>
				<Box sx={{display:'flex',gap:'8rem'}}>
					<Box sx={{display:'flex',flexDirection:'column',gap:'3rem',width:'19.25rem'}}>
						<audio controls style={{width:'100%',height:'3.25rem'}} src=""></audio>
>>>>>>> 9838cbd6d54e44f168e7a076cedd0993049add3d
						<Box sx={{display:'flex',justifyContent:'space-between',alignItems:'end'}}>
							<Typography sx={{fontWeight:700,fontSize:'15px',height:'1.125rem'}}>
								1. Nationality:
							</Typography>
<<<<<<< HEAD
							<input maxLength='15' onChange={e=>changeAnswer(1,e.target.value)} type="text" style={{width:'10.625rem',border:0,borderBottom:'1px solid #000000',outline:'none'}} />
						</Box>
					</Box>
					<Box sx={{display:'flex',flexDirection:'column',gap:'3rem',width:'19.25rem'}}>
						<audio controls style={{width:'100%',height:'3.25rem'}} src={track}></audio>
=======
							<input type="text" style={{width:'10.625rem',border:0,borderBottom:'1px solid #000000',outline:'none'}} />
						</Box>
					</Box>
					<Box sx={{display:'flex',flexDirection:'column',gap:'3rem',width:'19.25rem'}}>
						<audio controls style={{width:'100%',height:'3.25rem'}} src=""></audio>
>>>>>>> 9838cbd6d54e44f168e7a076cedd0993049add3d
						<Box sx={{display:'flex',justifyContent:'space-between',alignItems:'end'}}>
							<Typography sx={{fontWeight:700,fontSize:'15px',height:'1.125rem'}}>
								2. Nationality:
							</Typography>
<<<<<<< HEAD
							<input maxLength='15' onChange={e=>changeAnswer(2,e.target.value)} type="text" style={{width:'10.625rem',border:0,borderBottom:'1px solid #000000',outline:'none'}} />
						</Box>
					</Box>
				</Box>
				<Box sx={{display:'flex',gap:'9rem'}}>
					<Box sx={{display:'flex',flexDirection:'column',gap:'3rem',width:'19.25rem'}}>
						<audio controls style={{width:'100%',height:'3.25rem'}} src={track}></audio>
=======
							<input type="text" style={{width:'10.625rem',border:0,borderBottom:'1px solid #000000',outline:'none'}} />
						</Box>
					</Box>
				</Box>
				<Box sx={{display:'flex',gap:'8rem'}}>
					<Box sx={{display:'flex',flexDirection:'column',gap:'3rem',width:'19.25rem'}}>
						<audio controls style={{width:'100%',height:'3.25rem'}} src=""></audio>
>>>>>>> 9838cbd6d54e44f168e7a076cedd0993049add3d
						<Box sx={{display:'flex',justifyContent:'space-between',alignItems:'end'}}>
							<Typography sx={{fontWeight:700,fontSize:'15px',height:'1.125rem'}}>
								3. Nationality:
							</Typography>
<<<<<<< HEAD
							<input maxLength='15' onChange={e=>changeAnswer(3,e.target.value)} type="text" style={{width:'10.625rem',border:0,borderBottom:'1px solid #000000',outline:'none'}} />
						</Box>
					</Box>
					<Box sx={{display:'flex',flexDirection:'column',gap:'3rem',width:'19.25rem'}}>
						<audio controls style={{width:'100%',height:'3.25rem'}} src={track}></audio>
=======
							<input type="text" style={{width:'10.625rem',border:0,borderBottom:'1px solid #000000',outline:'none'}} />
						</Box>
					</Box>
					<Box sx={{display:'flex',flexDirection:'column',gap:'3rem',width:'19.25rem'}}>
						<audio controls style={{width:'100%',height:'3.25rem'}} src=""></audio>
>>>>>>> 9838cbd6d54e44f168e7a076cedd0993049add3d
						<Box sx={{display:'flex',justifyContent:'space-between',alignItems:'end'}}>
							<Typography sx={{fontWeight:700,fontSize:'15px',height:'1.125rem'}}>
								4. Nationality:
							</Typography>
<<<<<<< HEAD
							<input maxLength='15' onChange={e=>changeAnswer(4,e.target.value)} type="text" style={{width:'10.625rem',border:0,borderBottom:'1px solid #000000',outline:'none'}} />
=======
							<input type="text" style={{width:'10.625rem',border:0,borderBottom:'1px solid #000000',outline:'none'}} />
>>>>>>> 9838cbd6d54e44f168e7a076cedd0993049add3d
						</Box>
					</Box>
				</Box>
			</Box>


		</Box>
	)
}