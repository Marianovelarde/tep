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
				<ModalExercises close={handleClose} Content={Content} exerciseTitle={'5. Vocabulary Focus:'} />
			</Modal>
		</>
	)
}

export function Content() {

	return (
		<Box sx={{display:'flex',flexDirection:'column',paddingLeft:'2rem',gap:'2rem',paddingTop:'1rem',paddingBottom:'2rem'}}>
			<Typography sx={{ fontSize: '16px', fontWeight: 400 }}>
				Rearrange the words to form correct sentences using 'can' or 'can't'.
			</Typography>
			<Box sx={{ display: 'flex', alignItems:'center', flexDirection:'column', rowGap: '4rem', columnGap: '5rem' }}>
				<Box sx={{ display:'flex' }}>
					<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', width:'250px' }}>
						<input style={{ maxWidth: '8.375rem', height: '1.8125rem', borderRadius: '1.25rem', display: 'flex', textAlign: 'center', border: '1px solid black' }} type="text" disabled />
						<Box sx={{ display: 'flex', flexDirection:'column' }}>
							<Box>
								<Button variant='text' onClick={() => {}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
									speak
								</Button>
								<Button variant='text' onClick={() => {}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
									Can
								</Button>								
							</Box>
							<Box>
								<Button variant='text' onClick={() => {}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
									I
								</Button>
								<Button variant='text' onClick={() => {}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
									English
								</Button>
							</Box>
						</Box>
					</Box>
					<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem',  width:'250px' }}>
						<input style={{ maxWidth: '8.375rem', height: '1.8125rem', borderRadius: '1.25rem', display: 'flex', textAlign: 'center', border: '1px solid black' }} type="text" disabled />
						<Box sx={{ display: 'flex', flexDirection:'column'}}>
							<Box>
								<Button variant='text' onClick={() => {}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
									we
								</Button>
								<Button variant='text' onClick={() => {}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
									the
								</Button>
								<Button variant='text' onClick={() => {}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
									can't
								</Button>
							</Box>
							<Box>
								<Button variant='text' onClick={() => {}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
									park
								</Button>
								<Button variant='text' onClick={() => {}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
									in
								</Button>
								<Button variant='text' onClick={() => {}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
									play
								</Button>
							</Box>
						</Box>
					</Box>
					<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem',  width:'250px' }}>
						<input style={{ maxWidth: '8.375rem', height: '1.8125rem', borderRadius: '1.25rem', display: 'flex', textAlign: 'center', border: '1px solid black' }} type="text" disabled />
						<Box sx={{ display: 'flex', flexDirection:'column', alignItems:'center'}}>
							<Box>
								<Button variant='text' onClick={() => {}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
									can
								</Button>
								<Button variant='text' onClick={() => {}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
									drive
								</Button>
							</Box>
							<Box>
								<Button variant='text' onClick={() => {}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
									she
								</Button>
								<Button variant='text' onClick={() => {}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
									a
								</Button>
								<Button variant='text' onClick={() => {}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
									car
								</Button>
							</Box>
						</Box>
					</Box>
				</Box>
				<Box sx={{ display:'flex', gap:'3.3rem' }}>
					<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
						<input style={{ maxWidth: '8.375rem', height: '1.8125rem', borderRadius: '1.25rem', display: 'flex', textAlign: 'center', border: '1px solid black' }} type="text" disabled />
						<Box sx={{ display: 'flex', flexDirection:'column', alignItems:'center'}}>
							<Box>
								<Button variant='text' onClick={() => { }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
									can't
								</Button>
								<Button variant='text' onClick={() => {}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
									I
								</Button>
							</Box>
							<Box>
								<Button variant='text' onClick={() => {}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
									early
								</Button>
								<Button variant='text' onClick={() => {}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
									up
								</Button>
								<Button variant='text' onClick={() => {}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
									wake
								</Button>
							</Box>
						</Box>
					</Box>
					<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
						<input style={{ maxWidth: '8.375rem', height: '1.8125rem', borderRadius: '1.25rem', display: 'flex', textAlign: 'center', border: '1px solid black' }} type="text" disabled />
						<Box sx={{ display: 'flex', flexDirection:'column', alignItems:'center'}}>
							<Box>
								<Button variant='text' onClick={() => { }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
									you
								</Button>
								<Button variant='text' onClick={() => { }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
									can
								</Button>
							</Box>
							<Box>
								<Button variant='text' onClick={() => {}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
									tonight
								</Button>
								<Button variant='text' onClick={() => {}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
									come
								</Button>
								<Button variant='text' onClick={() => {}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
									over
								</Button>
							</Box>
						</Box>
					</Box>
					<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
						<input style={{ maxWidth: '8.375rem', height: '1.8125rem', borderRadius: '1.25rem', display: 'flex', textAlign: 'center', border: '1px solid black' }} type="text" disabled />
						<Box sx={{ display: 'flex', flexDirection:'column'}}>
							<Box>
								<Button variant='text' onClick={() => { }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
									they
								</Button>
								<Button variant='text' onClick={() => { }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
									in
								</Button>
								<Button variant='text' onClick={() => {}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
									can't
								</Button>
							</Box>
							<Box>
								<Button variant='text' onClick={() => {}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
									the
								</Button>
								<Button variant='text' onClick={() => {}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
									library
								</Button>
								<Button variant='text' onClick={() => {}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
									talk
								</Button>
							</Box>
							
						</Box>
					</Box>
				</Box>
			</Box>
		</Box>
	)
}