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


	return (
		<Box sx={{ display: 'flex', flexDirection: 'column', gap: '2rem', paddingTop: '1rem', paddingBottom: '2rem' }}>
			<Typography sx={{ fontSize: '16px', fontWeight: 400, paddingLeft: '2rem', width: '100%' }}>
				Choose the correct personal pronoun or possessive adjective to fill in the blanks.
			</Typography>
			<Box sx={{display:'flex',flexDirection:'column',gap:'0.75rem',paddingLeft:'4rem'}}> 
				<Box sx={{ display: 'flex',alignItems:'end',gap:'0.25rem' }}>
					<b style={{height:'1rem'}}>1.</b>
					<input style={{ border: '0', borderBottom: '1px solid black', outline: 'none', fontSize: '1rem', width: '5rem',height:'1rem', textAlign: 'center' }} type="text" />
					<Typography sx={{ fontWeight: 400, lineHeight: '1rem' }}>name is Jhon.</Typography>
					<b>(</b>
					<Button variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto' }}>
						He
					</Button>
					<b>/</b>
					<Button variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto' }}>
						His
					</Button>
					<b>)</b>
				</Box>
				<Box sx={{ display: 'flex',alignItems:'end',gap:'0.25rem' }}>
					<b>2.</b>
					<Typography sx={{ fontWeight: 400, lineHeight: '1rem' }}>This is Mary and</Typography>
					<input style={{ border: '0', borderBottom: '1px solid black', outline: 'none', fontSize: '1rem', width: '5rem',height:'1rem', textAlign: 'center' }} type="text" />
					<Typography sx={{ fontWeight: 400, lineHeight: '1rem' }}>dog.</Typography>
					<b>(</b>
					<Button variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto' }}>
						her
					</Button>
					<b>/</b>
					<Button variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto' }}>
						she
					</Button>
					<b>)</b>
				</Box>
				<Box sx={{ display: 'flex',alignItems:'end',gap:'0.25rem' }}> 
					<b>3.</b>
					<Typography sx={{ fontWeight: 400, lineHeight: '1rem' }}>We are friends.</Typography>
					<input style={{ border: '0', borderBottom: '1px solid black', outline: 'none', fontSize: '1rem', width: '5rem',height:'1rem', textAlign: 'center' }} type="text" />
					<Typography sx={{ fontWeight: 400, lineHeight: '1rem' }}>friends are kind.</Typography>
					<b>(</b>
					<Button variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto' }}>
						Our
					</Button>
					<b>/</b>
					<Button variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto' }}>
						We
					</Button>
					<b>)</b>
				</Box>
				<Box sx={{ display: 'flex',alignItems:'end',gap:'0.25rem' }}>
					<b>4.</b>
					<Typography sx={{ fontWeight: 400, lineHeight: '1rem' }}>I have a book.</Typography>
					<input style={{ border: '0', borderBottom: '1px solid black', outline: 'none', fontSize: '1rem', width: '5rem',height:'1rem', textAlign: 'center' }} type="text" />
					<Typography sx={{ fontWeight: 400, lineHeight: '1rem' }}>book is new.</Typography>
					<b>(</b>
					<Button variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto' }}>
						My
					</Button>
					<b>/</b>
					<Button variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto' }}>
						I
					</Button>
					<b>)</b>
				</Box>
				<Box sx={{ display: 'flex',alignItems:'end',gap:'0.25rem' }}>
					<b style={{height:'1rem'}}>5.</b>
					<input style={{ border: '0', borderBottom: '1px solid black', outline: 'none', fontSize: '1rem', width: '5rem',height:'1rem', textAlign: 'center' }} type="text" />
					<Typography sx={{ fontWeight: 400, lineHeight: '1rem' }}>are in the same class.</Typography>
					<b>(</b>
					<Button variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto' }}>
						They
					</Button>
					<b>/</b>
					<Button variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto' }}>
						Their
					</Button>
					<b>)</b>
				</Box>
				<Box sx={{ display: 'flex',alignItems:'end',gap:'0.25rem' }}>
					<b>6.</b>
					<Typography sx={{ fontWeight: 400, lineHeight: '1rem' }}>Tom is a student.</Typography>
					<input style={{ border: '0', borderBottom: '1px solid black', outline: 'none', fontSize: '1rem', width: '5rem',height:'1rem', textAlign: 'center' }} type="text" />
					<Typography sx={{ fontWeight: 400, lineHeight: '1rem' }}>school is big.</Typography>
					<b>(</b>
					<Button variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto' }}>
						His
					</Button>
					<b>/</b>
					<Button variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto' }}>
						He
					</Button>
					<b>)</b>
				</Box>
				<Box sx={{ display: 'flex',alignItems:'end',gap:'0.25rem' }}>
					<b>7.</b>
					<Typography sx={{ fontWeight: 400, lineHeight: '1rem' }}>She has a cat.</Typography>
					<input style={{ border: '0', borderBottom: '1px solid black', outline: 'none', fontSize: '1rem', width: '5rem',height:'1rem', textAlign: 'center' }} type="text" />
					<Typography sx={{ fontWeight: 400, lineHeight: '1rem' }}>cat is small.</Typography>
					<b>(</b>
					<Button variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto' }}>
						Her
					</Button>
					<b>/</b>
					<Button variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto' }}>
						She
					</Button>
					<b>)</b>
				</Box>
				<Box sx={{ display: 'flex',alignItems:'end',gap:'0.25rem' }}>
					<b>8.</b>
					<Typography sx={{ fontWeight: 400, lineHeight: '1rem' }}>These are my parents.</Typography>
					<input style={{ border: '0', borderBottom: '1px solid black', outline: 'none', fontSize: '1rem', width: '5rem',height:'1rem', textAlign: 'center' }} type="text" />
					<Typography sx={{ fontWeight: 400, lineHeight: '1rem' }}>are very nice.</Typography>
					<b>(</b>
					<Button variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto' }}>
						They
					</Button>
					<b>/</b>
					<Button variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto' }}>
						Their
					</Button>
					<b>)</b>
				</Box>
				<Box sx={{ display: 'flex',alignItems:'end',gap:'0.25rem' }}>
					<b>9.</b>
					<Typography sx={{ fontWeight: 400, lineHeight: '1rem' }}>Is this</Typography>
					<input style={{ border: '0', borderBottom: '1px solid black', outline: 'none', fontSize: '1rem', width: '5rem',height:'1rem', textAlign: 'center' }} type="text" />
					<Typography sx={{ fontWeight: 400, lineHeight: '1rem' }}>pen?</Typography>
					<b>(</b>
					<Button variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto' }}>
						your
					</Button>
					<b>/</b>
					<Button variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto' }}>
						you
					</Button>
					<b>)</b>
				</Box>
				<Box sx={{ display: 'flex',alignItems:'end',gap:'0.25rem' }}>
					<b style={{height:'1rem'}}>10.</b>
					<input style={{ border: '0', borderBottom: '1px solid black', outline: 'none', fontSize: '1rem', width: '5rem',height:'1rem', textAlign: 'center' }} type="text" />
					<Typography sx={{ fontWeight: 400, lineHeight: '1rem' }}>is my best friend.</Typography>
					<b>(</b>
					<Button variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto' }}>
						He
					</Button>
					<b>/</b>
					<Button variant='text' sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1rem', minWidth: 'auto' }}>
						His
					</Button>
					<b>)</b>
				</Box>
			</Box>

		</Box>
	)
}