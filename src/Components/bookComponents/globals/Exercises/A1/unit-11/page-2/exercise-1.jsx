import Box from '@mui/material/Box'
import Modal from '@mui/material/Modal'
import * as React from 'react'
import QuizIcon from '@mui/icons-material/Quiz'
import { MenuItem, ListItemIcon, ListItemText, Typography, Button } from '@mui/material'

import ModalExercises from '@/Components/ModalExercises/ModalExercises'
import { useState } from 'react'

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
				<ModalExercises close={handleClose} Content={Content} exerciseTitle={'3. Practice Excercises:'} />
			</Modal>
		</>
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
			<Typography sx={{ fontSize: '16px', fontWeight: 400 }}>
			Read each sentence and fill in the blank with the correct object
            pronoun based on the context provided. Choose from me, you, him,
            her, it, us, them.
			</Typography>
			<Box sx={{ display: 'flex', flexDirection: 'column', gap: '5rem' }}>
				<Box sx={{ display: 'flex', flexDirection: 'row',  gap: '1rem' }}>
					<Box sx={{ width: '250px' }}>
						<Box sx={{ paddingBottom:'60px', display: 'flex', alignItems: 'center', gap: '1rem' }}>
							<Typography sx={{ fontSize: '16px', fontWeight: 400,lineHeight:'1.25rem',height:'2.5rem' }}>
								<b>1.</b> John and I are working on a science project. Can you help with _______ this project?
							</Typography>
						</Box>
						<input style={{ maxWidth: '8.375rem', height: '1.8125rem', borderRadius: '1.25rem', display: 'flex', textAlign: 'center', border: '1px solid black' }} value={ answer[0] || ''} type="text" disabled />
						<Box>
							<Button variant='text' onClick={() => { changeAnswer(0,'Me') }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Me
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(0,'You')}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								You
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(0,'Him')}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Him
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(0,'Her')}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Her
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(0,'It')}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								It
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(0,'Us')}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Us
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(0,'Them')}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Them
							</Button>	
						</Box>
					</Box>
					<Box sx={{ width: '250px' }}>
						<Box sx={{ paddingBottom:'40px', display: 'flex', flexDirection: 'row', gap: '1rem' }}>
							<Typography sx={{ fontSize: '16px', fontWeight: 400,lineHeight:'1.25rem',height:'2.5rem' }}>
								<b>2.</b> My brother forgot his notebook at
								home. I will send the package to _______ tomorrow.
							</Typography>
						</Box>
						<input style={{ maxWidth: '8.375rem', height: '1.8125rem', borderRadius: '1.25rem', display: 'flex', textAlign: 'center', border: '1px solid black' }} value={ answer[1] || ''} type="text" disabled />
						<Box>
							<Button variant='text' onClick={() => { changeAnswer(1,'Me') }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Me
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(1,'You')}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								You
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(1,'Him')}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Him
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(1,'Her')}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Her
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(1,'It')}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								It
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(1,'Us')}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Us
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(1,'Them')}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Them
							</Button>
						</Box>
					</Box>
					<Box sx={{ width: '250px' }}>
						<Box sx={{ paddingBottom: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
							<Typography sx={{ fontSize: '15px', fontWeight: 400,lineHeight:'1.25rem',height:'2.5rem' }}>
								<b>3.</b> There are three new students in class today. The teacher is talking to _______
							</Typography>
						</Box>
						<input style={{ maxWidth: '8.375rem', height: '1.8125rem', borderRadius: '1.25rem', display: 'flex', textAlign: 'center', border: '1px solid black' }} value={ answer[2] || ''} type="text" disabled />
						<Box>
							<Button variant='text' onClick={() => { changeAnswer(2,'Me') }} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Me
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(2,'You')}} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								You
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(2,'Him')}} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Him
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(2,'Her')}} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Her
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(2,'It')}} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								It
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(2,'Us')}} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Us
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(2,'Them')}} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Them
							</Button>
						</Box>
					</Box>
					<Box sx={{ width:'250px' }}>
						<Box sx={{ paddingBottom:'40px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
							<Typography sx={{ fontSize: '15px', fontWeight: 400,lineHeight:'1.25rem',height:'2.5rem'}}>
								<b>4.</b> My little sister admires our grandmother a lot. She always listens to _______
							</Typography>
						</Box>
						<input style={{ maxWidth: '8.375rem', height: '1.8125rem', borderRadius: '1.25rem', display: 'flex', textAlign: 'center', border: '1px solid black' }} value={ answer[3] || ''} type="text" disabled />
						<Box>
							<Button variant='text' onClick={() => { changeAnswer(3,'Me') }} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Me
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(3,'You')}} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								You
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(3,'Him')}} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Him
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(3,'Her')}} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Her
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(3,'It')}} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								It
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(3,'Us')}} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
							Us
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(3,'Them')}} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Them
							</Button>
						</Box>
					</Box>
				</Box>
				<Box sx={{ display: 'flex', flexDirection: 'row',  gap: '1rem' }}>
					<Box sx={{ width: '250px' }}>
						<Box sx={{ paddingBottom:'37px',display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
							<Typography sx={{ fontSize: '15px', fontWeight: 400,lineHeight:'1.25rem',height:'2.5rem' }}>
								<b>5.</b> Lucy and Mark went jogging this morning. They saw _______ at the park
							</Typography>
						</Box>
						<input style={{ maxWidth: '8.375rem', height: '1.8125rem', borderRadius: '1.25rem', display: 'flex', textAlign: 'center', border: '1px solid black' }} value={ answer[4] || ''} type="text" disabled />
						<Box>
								<Button variant='text' onClick={() => { changeAnswer(4,'Me') }} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
									Me
								</Button>
								<Button variant='text' onClick={() => { changeAnswer(4,'You')}} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
									You
								</Button>
								<Button variant='text' onClick={() => { changeAnswer(4,'Him')}} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
									Him
								</Button>
								<Button variant='text' onClick={() => { changeAnswer(4,'Her')}} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
									Her
								</Button>
								<Button variant='text' onClick={() => { changeAnswer(4,'It')}} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
									It
								</Button>
								<Button variant='text' onClick={() => { changeAnswer(4,'Us')}} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
									Us
								</Button>
								<Button variant='text' onClick={() => { changeAnswer(4,'Them')}} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
									Them
								</Button>
						</Box>
					</Box>
					<Box sx={{ width:'250px' }}>
						<Box sx={{ paddingBottom:'40px',display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
							<Typography sx={{ fontSize: '15px', fontWeight: 400,lineHeight:'1.25rem',height:'2.5rem'}}>
								<b>6.</b> Your friend Sarah has been misled about the meeting time. Please tell _______ the truth.
							</Typography>
						</Box>
						<input style={{ maxWidth: '8.375rem', height: '1.8125rem', borderRadius: '1.25rem', display: 'flex', textAlign: 'center', border: '1px solid black' }} value={ answer[5] || ''} type="text" disabled />
						<Box>
							<Button variant='text' onClick={() => { changeAnswer(5,'Me') }} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Me
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(5,'You')}} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								You
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(5,'Him')}} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Him
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(5,'Her')}} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Her
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(5,'It')}} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								It
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(5,'Us')}} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
							Us
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(5,'Them')}} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Them
							</Button>
						</Box>
					</Box>
					<Box sx={{ width: '250px' }}>
						<Box sx={{ paddingBottom:'20px',display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
							<Typography sx={{ fontSize: '15px', fontWeight: 400,lineHeight:'1.25rem',height:'2.5rem' }}>
								<b>7.</b> There's a little mouse in the living room. The cat is chasing _______
							</Typography>
						</Box>
						<input style={{ maxWidth: '8.375rem', height: '1.8125rem', borderRadius: '1.25rem', display: 'flex', textAlign: 'center', border: '1px solid black' }} value={ answer[6] || ''} type="text" disabled />
						<Box sx={{ display: 'flex', flexDirection: 'column' }}>
							<Box>
								<Button variant='text' onClick={() => { changeAnswer(6,'Me') }} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
									Me
								</Button>
								<Button variant='text' onClick={() => { changeAnswer(6,'You')}} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
									You
								</Button>
								<Button variant='text' onClick={() => { changeAnswer(6,'Him')}} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
									Him
								</Button>
								<Button variant='text' onClick={() => { changeAnswer(6,'Her')}} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
									Her
								</Button>
								<Button variant='text' onClick={() => { changeAnswer(6,'It')}} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
									It
								</Button>
							</Box>
							<Box>
								<Button variant='text' onClick={() => { changeAnswer(6,'Us')}} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
									Us
								</Button>
								<Button variant='text' onClick={() => { changeAnswer(6,'Them')}} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
									Them
								</Button>
							</Box>
						</Box>
					</Box>
					<Box sx={{ width:'250px' }}>
						<Box sx={{ paddingBottom:'39px',display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
							<Typography sx={{ fontSize: '15px', fontWeight: 400,lineHeight:'1.25rem',height:'2.5rem'}}>
								<b>8.</b> My friends' family just moved into a new house. We gave _______ our old toys.
							</Typography>
						</Box>
						<input style={{ maxWidth: '8.375rem', height: '1.8125rem', borderRadius: '1.25rem', display: 'flex', textAlign: 'center', border: '1px solid black' }} value={ answer[7] || ''} type="text" disabled />
						<Box>
							<Button variant='text' onClick={() => { changeAnswer(7,'Me') }} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Me
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(7,'You')}} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								You
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(7,'Him')}} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Him
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(7,'Her')}} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Her
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(7,'It')}} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								It
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(7,'Us')}} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
							Us
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(7,'Them')}} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Them
							</Button>
						</Box>
					</Box>
				</Box>
				<Box sx={{ display: 'flex', flexDirection: 'row',  gap: '1rem' }}>
				<Box sx={{ width: '250px' }}>
						<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
							<Typography sx={{ fontSize: '15px', fontWeight: 400,lineHeight:'1.25rem',height:'2.5rem' }}>
								<b>9.</b> Jack is my best friend in class. I want to sit next to _______
							</Typography>
						</Box>
						<input style={{ maxWidth: '8.375rem', height: '1.8125rem', borderRadius: '1.25rem', display: 'flex', textAlign: 'center', border: '1px solid black' }} value={ answer[8] || ''} type="text" disabled />
						<Box>
							<Button variant='text' onClick={() => { changeAnswer(8,'Me') }} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Me
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(8,'You')}} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								You
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(8,'Him')}} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Him
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(8,'Her')}} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Her
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(8,'It')}} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								It
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(8,'Us')}} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Us
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(8,'Them')}} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Them
							</Button>
						</Box>
					</Box>
					<Box sx={{ width:'250px' }}>
						<Box sx={{ paddingBottom:'20px',display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
							<Typography sx={{ fontSize: '15px', fontWeight: 400,lineHeight:'1.25rem',height:'2.5rem'}}>
								<b>10.</b> Our team played really well, but the crowd was distracted. They didn't notice _______
							</Typography>
						</Box>
						<input style={{ maxWidth: '8.375rem', height: '1.8125rem', borderRadius: '1.25rem', display: 'flex', textAlign: 'center', border: '1px solid black' }} value={ answer[9] || ''} type="text" disabled />
						<Box>
							<Button variant='text' onClick={() => { changeAnswer(9,'Me') }} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Me
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(9,'You')}} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								You
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(9,'Him')}} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Him
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(9,'Her')}} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Her
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(9,'It')}} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								It
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(9,'Us')}} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
							Us
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(9,'Them')}} sx={{ fontSize: '14px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Them
							</Button>
						</Box>
					</Box>
				</Box>
			</Box>
		</Box>
	)
}