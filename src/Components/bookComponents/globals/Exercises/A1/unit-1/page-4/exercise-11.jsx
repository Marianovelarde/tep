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
				<ModalExercises close={handleClose} Content={Content} exerciseTitle={'11. People You Know'} />
			</Modal>
		</>
	)
}

export function Content() {
<<<<<<< HEAD
	const [answer, setAnswer] = useState([])

	const changeAnswer = (index,ans) =>{
		const arrayAnswers=[...answer]
		arrayAnswers[index]=ans
		setAnswer(arrayAnswers)
	}

	return (
		<Box sx={{ display: 'flex', flexDirection: 'column', gap: '2rem', paddingY:'2rem'}}>
			<Typography sx={{ fontSize: '1rem', fontWeight: 400, paddingLeft: '2rem',lineHeight:'1.25rem' }}>
=======


	return (
		<Box sx={{ display: 'flex', flexDirection: 'column', gap: '2rem', paddingTop: '1rem', paddingBottom: '2rem' }}>
			<Typography sx={{ fontSize: '16px', fontWeight: 400, paddingLeft: '2rem', width: '100%' }}>
>>>>>>> 9838cbd6d54e44f168e7a076cedd0993049add3d
				Choose the correct personal pronoun or possessive adjective to fill in the blanks.
			</Typography>
			<Box sx={{display:'flex',flexDirection:'column',gap:'0.75rem',paddingLeft:'4rem'}}> 
				<Box sx={{ display: 'flex',alignItems:'end',gap:'0.25rem' }}>
					<b style={{height:'1rem'}}>1.</b>
<<<<<<< HEAD
					<input style={{ border: '0', borderBottom: '1px solid black', outline: 'none', fontSize: '1rem', width: '5rem',height:'1rem', textAlign: 'center' }} type="text" value={answer[0] || ''} disabled/>
					<Typography sx={{ fontWeight: 400, lineHeight: '1rem' }}>name is Jhon.</Typography>
					<b>(</b>
					<Button onClick={()=>{changeAnswer(0,'He')}} variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto', color: answer[0]=='He' ? 'blue': 'black' }}>
						He
					</Button>
					<b>/</b>
					<Button onClick={()=>{changeAnswer(0,'His')}} variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto', color: answer[0]=='His' ? 'blue': 'black' }}>
=======
					<input style={{ border: '0', borderBottom: '1px solid black', outline: 'none', fontSize: '1rem', width: '5rem',height:'1rem', textAlign: 'center' }} type="text" />
					<Typography sx={{ fontWeight: 400, lineHeight: '1rem' }}>name is Jhon.</Typography>
					<b>(</b>
					<Button variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto' }}>
						He
					</Button>
					<b>/</b>
					<Button variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto' }}>
>>>>>>> 9838cbd6d54e44f168e7a076cedd0993049add3d
						His
					</Button>
					<b>)</b>
				</Box>
				<Box sx={{ display: 'flex',alignItems:'end',gap:'0.25rem' }}>
					<b>2.</b>
					<Typography sx={{ fontWeight: 400, lineHeight: '1rem' }}>This is Mary and</Typography>
<<<<<<< HEAD
					<input style={{ border: '0', borderBottom: '1px solid black', outline: 'none', fontSize: '1rem', width: '5rem',height:'1rem', textAlign: 'center' }} type="text" value={answer[1] || ''} disabled />
					<Typography sx={{ fontWeight: 400, lineHeight: '1rem' }}>dog.</Typography>
					<b>(</b>
					<Button onClick={()=>{changeAnswer(1,'her')}} variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto', color: answer[1]=='her' ? 'blue': 'black' }}>
						her
					</Button>
					<b>/</b>
					<Button onClick={()=>{changeAnswer(1,'she')}} variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto', color: answer[1]=='she' ? 'blue': 'black' }}>
=======
					<input style={{ border: '0', borderBottom: '1px solid black', outline: 'none', fontSize: '1rem', width: '5rem',height:'1rem', textAlign: 'center' }} type="text" />
					<Typography sx={{ fontWeight: 400, lineHeight: '1rem' }}>dog.</Typography>
					<b>(</b>
					<Button variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto' }}>
						her
					</Button>
					<b>/</b>
					<Button variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto' }}>
>>>>>>> 9838cbd6d54e44f168e7a076cedd0993049add3d
						she
					</Button>
					<b>)</b>
				</Box>
				<Box sx={{ display: 'flex',alignItems:'end',gap:'0.25rem' }}> 
					<b>3.</b>
					<Typography sx={{ fontWeight: 400, lineHeight: '1rem' }}>We are friends.</Typography>
<<<<<<< HEAD
					<input style={{ border: '0', borderBottom: '1px solid black', outline: 'none', fontSize: '1rem', width: '5rem',height:'1rem', textAlign: 'center' }} type="text" value={answer[2] || ''} disabled/>
					<Typography sx={{ fontWeight: 400, lineHeight: '1rem' }}>friends are kind.</Typography>
					<b>(</b>
					<Button onClick={()=>{changeAnswer(2,'Our')}} variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto', color: answer[2]=='Our' ? 'blue': 'black' }}>
						Our
					</Button>
					<b>/</b>
					<Button onClick={()=>{changeAnswer(2,'We')}} variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto', color: answer[2]=='We' ? 'blue': 'black' }}>
=======
					<input style={{ border: '0', borderBottom: '1px solid black', outline: 'none', fontSize: '1rem', width: '5rem',height:'1rem', textAlign: 'center' }} type="text" />
					<Typography sx={{ fontWeight: 400, lineHeight: '1rem' }}>friends are kind.</Typography>
					<b>(</b>
					<Button variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto' }}>
						Our
					</Button>
					<b>/</b>
					<Button variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto' }}>
>>>>>>> 9838cbd6d54e44f168e7a076cedd0993049add3d
						We
					</Button>
					<b>)</b>
				</Box>
				<Box sx={{ display: 'flex',alignItems:'end',gap:'0.25rem' }}>
					<b>4.</b>
					<Typography sx={{ fontWeight: 400, lineHeight: '1rem' }}>I have a book.</Typography>
<<<<<<< HEAD
					<input style={{ border: '0', borderBottom: '1px solid black', outline: 'none', fontSize: '1rem', width: '5rem',height:'1rem', textAlign: 'center' }} type="text" value={answer[3] || ''} disabled/>
					<Typography sx={{ fontWeight: 400, lineHeight: '1rem' }}>book is new.</Typography>
					<b>(</b>
					<Button onClick={()=>{changeAnswer(3,'My')}} variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto', color: answer[3]=='My' ? 'blue': 'black' }}>
						My
					</Button>
					<b>/</b>
					<Button onClick={()=>{changeAnswer(3,'I')}} variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto', color: answer[3]=='I' ? 'blue': 'black' }}>
=======
					<input style={{ border: '0', borderBottom: '1px solid black', outline: 'none', fontSize: '1rem', width: '5rem',height:'1rem', textAlign: 'center' }} type="text" />
					<Typography sx={{ fontWeight: 400, lineHeight: '1rem' }}>book is new.</Typography>
					<b>(</b>
					<Button variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto' }}>
						My
					</Button>
					<b>/</b>
					<Button variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto' }}>
>>>>>>> 9838cbd6d54e44f168e7a076cedd0993049add3d
						I
					</Button>
					<b>)</b>
				</Box>
				<Box sx={{ display: 'flex',alignItems:'end',gap:'0.25rem' }}>
					<b style={{height:'1rem'}}>5.</b>
<<<<<<< HEAD
					<input style={{ border: '0', borderBottom: '1px solid black', outline: 'none', fontSize: '1rem', width: '5rem',height:'1rem', textAlign: 'center' }} type="text" value={answer[4] || ''} disabled/>
					<Typography sx={{ fontWeight: 400, lineHeight: '1rem' }}>are in the same class.</Typography>
					<b>(</b>
					<Button onClick={()=>{changeAnswer(4,'They')}} variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto', color: answer[4]=='They' ? 'blue': 'black' }}>
						They
					</Button>
					<b>/</b>
					<Button onClick={()=>{changeAnswer(4,'Their')}} variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto', color: answer[4]=='Their' ? 'blue': 'black' }}>
=======
					<input style={{ border: '0', borderBottom: '1px solid black', outline: 'none', fontSize: '1rem', width: '5rem',height:'1rem', textAlign: 'center' }} type="text" />
					<Typography sx={{ fontWeight: 400, lineHeight: '1rem' }}>are in the same class.</Typography>
					<b>(</b>
					<Button variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto' }}>
						They
					</Button>
					<b>/</b>
					<Button variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto' }}>
>>>>>>> 9838cbd6d54e44f168e7a076cedd0993049add3d
						Their
					</Button>
					<b>)</b>
				</Box>
				<Box sx={{ display: 'flex',alignItems:'end',gap:'0.25rem' }}>
					<b>6.</b>
					<Typography sx={{ fontWeight: 400, lineHeight: '1rem' }}>Tom is a student.</Typography>
<<<<<<< HEAD
					<input style={{ border: '0', borderBottom: '1px solid black', outline: 'none', fontSize: '1rem', width: '5rem',height:'1rem', textAlign: 'center' }} type="text" value={answer[5] || ''} disabled/>
					<Typography sx={{ fontWeight: 400, lineHeight: '1rem' }}>school is big.</Typography>
					<b>(</b>
					<Button onClick={()=>{changeAnswer(5,'His')}} variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto', color: answer[5]=='His' ? 'blue': 'black' }}>
						His
					</Button>
					<b>/</b>
					<Button onClick={()=>{changeAnswer(5,'He')}} variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto', color: answer[5]=='He' ? 'blue': 'black' }}>
=======
					<input style={{ border: '0', borderBottom: '1px solid black', outline: 'none', fontSize: '1rem', width: '5rem',height:'1rem', textAlign: 'center' }} type="text" />
					<Typography sx={{ fontWeight: 400, lineHeight: '1rem' }}>school is big.</Typography>
					<b>(</b>
					<Button variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto' }}>
						His
					</Button>
					<b>/</b>
					<Button variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto' }}>
>>>>>>> 9838cbd6d54e44f168e7a076cedd0993049add3d
						He
					</Button>
					<b>)</b>
				</Box>
				<Box sx={{ display: 'flex',alignItems:'end',gap:'0.25rem' }}>
					<b>7.</b>
					<Typography sx={{ fontWeight: 400, lineHeight: '1rem' }}>She has a cat.</Typography>
<<<<<<< HEAD
					<input style={{ border: '0', borderBottom: '1px solid black', outline: 'none', fontSize: '1rem', width: '5rem',height:'1rem', textAlign: 'center' }} type="text" value={answer[6] || ''} disabled/>
					<Typography sx={{ fontWeight: 400, lineHeight: '1rem' }}>cat is small.</Typography>
					<b>(</b>
					<Button onClick={()=>{changeAnswer(6,'Her')}} variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto', color: answer[6]=='Her' ? 'blue': 'black' }}>
						Her
					</Button>
					<b>/</b>
					<Button onClick={()=>{changeAnswer(6,'She')}} variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto', color: answer[6]=='She' ? 'blue': 'black' }}>
=======
					<input style={{ border: '0', borderBottom: '1px solid black', outline: 'none', fontSize: '1rem', width: '5rem',height:'1rem', textAlign: 'center' }} type="text" />
					<Typography sx={{ fontWeight: 400, lineHeight: '1rem' }}>cat is small.</Typography>
					<b>(</b>
					<Button variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto' }}>
						Her
					</Button>
					<b>/</b>
					<Button variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto' }}>
>>>>>>> 9838cbd6d54e44f168e7a076cedd0993049add3d
						She
					</Button>
					<b>)</b>
				</Box>
				<Box sx={{ display: 'flex',alignItems:'end',gap:'0.25rem' }}>
					<b>8.</b>
					<Typography sx={{ fontWeight: 400, lineHeight: '1rem' }}>These are my parents.</Typography>
<<<<<<< HEAD
					<input style={{ border: '0', borderBottom: '1px solid black', outline: 'none', fontSize: '1rem', width: '5rem',height:'1rem', textAlign: 'center' }} type="text" value={answer[7] || ''} disabled/>
					<Typography sx={{ fontWeight: 400, lineHeight: '1rem' }}>are very nice.</Typography>
					<b>(</b>
					<Button onClick={()=>{changeAnswer(7,'They')}} variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto', color: answer[7]=='They' ? 'blue': 'black' }}>
						They
					</Button>
					<b>/</b>
					<Button onClick={()=>{changeAnswer(7,'Their')}} variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto', color: answer[7]=='Their' ? 'blue': 'black' }}>
=======
					<input style={{ border: '0', borderBottom: '1px solid black', outline: 'none', fontSize: '1rem', width: '5rem',height:'1rem', textAlign: 'center' }} type="text" />
					<Typography sx={{ fontWeight: 400, lineHeight: '1rem' }}>are very nice.</Typography>
					<b>(</b>
					<Button variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto' }}>
						They
					</Button>
					<b>/</b>
					<Button variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto' }}>
>>>>>>> 9838cbd6d54e44f168e7a076cedd0993049add3d
						Their
					</Button>
					<b>)</b>
				</Box>
				<Box sx={{ display: 'flex',alignItems:'end',gap:'0.25rem' }}>
					<b>9.</b>
					<Typography sx={{ fontWeight: 400, lineHeight: '1rem' }}>Is this</Typography>
<<<<<<< HEAD
					<input style={{ border: '0', borderBottom: '1px solid black', outline: 'none', fontSize: '1rem', width: '5rem',height:'1rem', textAlign: 'center' }} type="text" value={answer[8] || ''} disabled/>
					<Typography sx={{ fontWeight: 400, lineHeight: '1rem' }}>pen?</Typography>
					<b>(</b>
					<Button onClick={()=>{changeAnswer(8,'your')}} variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto', color: answer[8]=='your' ? 'blue': 'black' }}>
						your
					</Button>
					<b>/</b>
					<Button onClick={()=>{changeAnswer(8,'you')}} variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto', color: answer[8]=='you' ? 'blue': 'black' }}>
=======
					<input style={{ border: '0', borderBottom: '1px solid black', outline: 'none', fontSize: '1rem', width: '5rem',height:'1rem', textAlign: 'center' }} type="text" />
					<Typography sx={{ fontWeight: 400, lineHeight: '1rem' }}>pen?</Typography>
					<b>(</b>
					<Button variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto' }}>
						your
					</Button>
					<b>/</b>
					<Button variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto' }}>
>>>>>>> 9838cbd6d54e44f168e7a076cedd0993049add3d
						you
					</Button>
					<b>)</b>
				</Box>
				<Box sx={{ display: 'flex',alignItems:'end',gap:'0.25rem' }}>
					<b style={{height:'1rem'}}>10.</b>
<<<<<<< HEAD
					<input style={{ border: '0', borderBottom: '1px solid black', outline: 'none', fontSize: '1rem', width: '5rem',height:'1rem', textAlign: 'center' }} type="text" value={answer[9] || ''} disabled/>
					<Typography sx={{ fontWeight: 400, lineHeight: '1rem' }}>is my best friend.</Typography>
					<b>(</b>
					<Button onClick={()=>{changeAnswer(9,'He')}} variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto', color: answer[9]=='He' ? 'blue': 'black' }}>
						He
					</Button>
					<b>/</b>
					<Button onClick={()=>{changeAnswer(9,'His')}} variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto', color: answer[9]=='His' ? 'blue': 'black' }}>
=======
					<input style={{ border: '0', borderBottom: '1px solid black', outline: 'none', fontSize: '1rem', width: '5rem',height:'1rem', textAlign: 'center' }} type="text" />
					<Typography sx={{ fontWeight: 400, lineHeight: '1rem' }}>is my best friend.</Typography>
					<b>(</b>
					<Button variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto' }}>
						He
					</Button>
					<b>/</b>
					<Button variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto' }}>
>>>>>>> 9838cbd6d54e44f168e7a076cedd0993049add3d
						His
					</Button>
					<b>)</b>
				</Box>
			</Box>

		</Box>
	)
}