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
				<ModalExercises close={handleClose} Content={Content} exerciseTitle={'3. Vocabulary focus:'} />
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
			Complete the sentences using the correct adverb of degree from the table above.
			</Typography>
			<Box sx={{ display: 'flex', flexDirection: 'column', gap: '5rem' }}>
				<Box sx={{ display: 'flex', flexDirection: 'row',  gap: '1rem' }}>
					<Box sx={{ width: '255px', display:'flex', flexDirection:'column', justifyContent:'space-around' }}>
						<Box sx={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
							<Typography sx={{ fontSize: '16px', fontWeight: 400,lineHeight:'1.25rem',height:'2.5rem' }}>
								<b>1.</b> The book was _______ long, so I couldn't finish it in one day.
							</Typography>
						</Box>
						<input style={{ maxWidth: '8.375rem', height: '1.8125rem', borderRadius: '1.25rem', display: 'flex', textAlign: 'center', border: '1px solid black' }} value={ answer[0] || ''} type="text" disabled />
						<Box >
							<Button variant='text' onClick={() => { changeAnswer(0,'Very') }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Very
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(0,'Quite')}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Quite
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(0,'Extremely')}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Extremely
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(0,'Rather')}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Rather
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(0,'Too')}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Too
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(0,'Enough')}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Enough
							</Button>
						</Box>
					</Box>
					<Box sx={{ width: '250px', display:'flex', flexDirection:'column', justifyContent:'space-around'}}>
						<Box sx={{ display: 'flex', flexDirection: 'row', gap: '1rem' }}>
							<Typography sx={{ fontSize: '16px', fontWeight: 400,lineHeight:'1.25rem',height:'2.5rem' }}>
								<b>2.</b> The coffee is _______ strong for my taste.
							</Typography>
						</Box>
						<input style={{ maxWidth: '8.375rem', height: '1.8125rem', borderRadius: '1.25rem', display: 'flex', textAlign: 'center', border: '1px solid black' }} value={ answer[1] || ''} type="text" disabled />
						<Box>
                        <Button variant='text' onClick={() => { changeAnswer(1,'Very') }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Very
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(1,'Quite')}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Quite
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(1,'Extremely')}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Extremely
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(1,'Rather')}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Rather
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(1,'Too')}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Too
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(1,'Enough')}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Enough
							</Button>
						</Box>
					</Box>
					<Box sx={{ width: '250px', display:'flex', flexDirection:'column', justifyContent:'space-around'  }}>
						<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
							<Typography sx={{ fontSize: '15px', fontWeight: 400,lineHeight:'1.25rem',height:'2.5rem' }}>
								<b>3.</b> They were _______ pleased with the results of the test.
							</Typography>
						</Box>
						<input style={{ maxWidth: '8.375rem', height: '1.8125rem', borderRadius: '1.25rem', display: 'flex', textAlign: 'center', border: '1px solid black' }} value={ answer[2] || ''} type="text" disabled />
						<Box>
                        <Button variant='text' onClick={() => { changeAnswer(2,'Very') }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Very
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(2,'Quite')}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Quite
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(2,'Extremely')}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Extremely
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(2,'Rather')}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Rather
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(2,'Too')}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Too
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(2,'Enough')}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Enough
							</Button>
						</Box>
					</Box>
				</Box>
				<Box sx={{ display: 'flex', flexDirection: 'row',  gap: '1rem' }}>
					<Box sx={{ width:'250px', display:'flex', flexDirection:'column', justifyContent:'space-around'  }}>
						<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
							<Typography sx={{ fontSize: '15px', fontWeight: 400,lineHeight:'1.25rem',height:'2.5rem'}}>
								<b>4.</b> The room is _______ small for such a large meeting.
							</Typography>
						</Box>
						<input style={{ maxWidth: '8.375rem', height: '1.8125rem', borderRadius: '1.25rem', display: 'flex', textAlign: 'center', border: '1px solid black' }} value={ answer[3] || ''} type="text" disabled />
						<Box>
                            <Button variant='text' onClick={() => { changeAnswer(3,'Very') }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Very
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(3,'Quite')}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Quite
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(3,'Extremely')}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Extremely
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(3,'Rather')}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Rather
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(3,'Too')}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Too
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(3,'Enough')}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Enough
							</Button>
						</Box>
					</Box>
					<Box sx={{ width: '250px', display:'flex', flexDirection:'column', justifyContent:'space-around'  }}>
						<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
							<Typography sx={{ fontSize: '15px', fontWeight: 400,lineHeight:'1.25rem',height:'2.5rem' }}>
								<b>5.</b> She speaks English _______ well for a beginner.
							</Typography>
						</Box>
						<input style={{ maxWidth: '8.375rem', height: '1.8125rem', borderRadius: '1.25rem', display: 'flex', textAlign: 'center', border: '1px solid black' }} value={ answer[4] || ''} type="text" disabled />
						<Box>
                            <Button variant='text' onClick={() => { changeAnswer(4,'Very') }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Very
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(4,'Quite')}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Quite
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(4,'Extremely')}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Extremely
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(4,'Rather')}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Rather
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(4,'Too')}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Too
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(4,'Enough')}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Enough
							</Button>
						</Box>
					</Box>
					<Box sx={{ width:'250px', display:'flex', flexDirection:'column', justifyContent:'space-around'  }}>
						<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
							<Typography sx={{ fontSize: '15px', fontWeight: 400,lineHeight:'1.25rem',height:'2.5rem'}}>
								<b>6.</b> It was _______ cold outside, so they decided to stay in.
							</Typography>
						</Box>
						<input style={{ maxWidth: '8.375rem', height: '1.8125rem', borderRadius: '1.25rem', display: 'flex', textAlign: 'center', border: '1px solid black' }} value={ answer[5] || ''} type="text" disabled />
						<Box>
                            <Button variant='text' onClick={() => { changeAnswer(5,'Very') }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Very
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(5,'Quite')}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Quite
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(5,'Extremely')}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Extremely
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(5,'Rather')}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Rather
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(5,'Too')}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Too
							</Button>
							<Button variant='text' onClick={() => { changeAnswer(5,'Enough')}} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: 'black', height: '1.25rem' }}>
								Enough
							</Button>   
						</Box>
					</Box>
				</Box>
			</Box>
		</Box>
	)
}