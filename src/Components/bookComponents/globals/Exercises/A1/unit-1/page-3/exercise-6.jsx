import Box from '@mui/material/Box'
import Modal from '@mui/material/Modal'
import * as React from 'react'
import QuizIcon from '@mui/icons-material/Quiz'
import { MenuItem, ListItemIcon, ListItemText, Typography, Button } from '@mui/material'
<<<<<<< HEAD
import img1 from '../../../../../../../assets/modalMedia/A1/unit-1/exercise6/1.png'
import img2 from '../../../../../../../assets/modalMedia/A1/unit-1/exercise6/2.png'
import img3 from '../../../../../../../assets/modalMedia/A1/unit-1/exercise6/3.png'
import img4 from '../../../../../../../assets/modalMedia/A1/unit-1/exercise6/4.png'
import img5 from '../../../../../../../assets/modalMedia/A1/unit-1/exercise6/5.png'
import img6 from '../../../../../../../assets/modalMedia/A1/unit-1/exercise6/6.png'
import img7 from '../../../../../../../assets/modalMedia/A1/unit-1/exercise6/7.png'
import img8 from '../../../../../../../assets/modalMedia/A1/unit-1/exercise6/8.png'
import img9 from '../../../../../../../assets/modalMedia/A1/unit-1/exercise6/9.png'
import img10 from '../../../../../../../assets/modalMedia/A1/unit-1/exercise6/10.png'
=======
import img1 from '@/assets/modalMedia/A1/unit-1/exercise6/1.png'
import img2 from '@/assets/modalMedia/A1/unit-1/exercise6/2.png'
import img3 from '@/assets/modalMedia/A1/unit-1/exercise6/3.png'
import img4 from '@/assets/modalMedia/A1/unit-1/exercise6/4.png'
import img5 from '@/assets/modalMedia/A1/unit-1/exercise6/5.png'
import img6 from '@/assets/modalMedia/A1/unit-1/exercise6/6.png'
import img7 from '@/assets/modalMedia/A1/unit-1/exercise6/7.png'
import img8 from '@/assets/modalMedia/A1/unit-1/exercise6/8.png'
import img9 from '@/assets/modalMedia/A1/unit-1/exercise6/9.png'
import img10 from '@/assets/modalMedia/A1/unit-1/exercise6/10.png'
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
				<ModalExercises close={handleClose} Content={Content} exerciseTitle={'6.- Nationalities and countries'} />
			</Modal>
		</>
	)
}

export function Content() {

	const [answer, setAnswer] = useState([])

	const changeAnswer = (index, ans) => {
		const arrayAnswers = [...answer]
		arrayAnswers[index] = ans
		setAnswer(arrayAnswers)
	}
	return (
<<<<<<< HEAD
		<Box sx={{ display: 'flex', flexDirection: 'column',  gap: '2rem', paddingY:'2rem'}}>
			<Typography sx={{ fontSize: '1rem', fontWeight: 400, paddingLeft: '2rem',lineHeight:'1.25rem' }}>
				Vocabulary Exercise: underline the correct adjective according to the country given
			</Typography>
			<Box sx={{ display: 'flex', justifyContent: 'center', width: '100%',gap:'2rem' }}>
=======
		<Box sx={{ display: 'flex', flexDirection: 'column', paddingLeft: '2rem', gap: '2rem', paddingTop: '1rem', paddingBottom: '2rem' }}>
			<Typography sx={{ fontSize: '16px', fontWeight: 400 }}>
				Vocabulary Exercise: underline the correct adjective according to the country given
			</Typography>
			<Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
>>>>>>> 9838cbd6d54e44f168e7a076cedd0993049add3d
				<Box sx={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
					<Box sx={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
						<img style={{ width: '3.5rem', height: '2.25rem' }} src={img1} alt="" />
						<Box sx={{ display: 'flex', alignItems: 'center' }}>
							<Typography sx={{ fontWeight: 400 }}>
								<b>1.</b> Japan - <b>(</b>
							</Typography>
							<Button variant='text' onClick={() => { changeAnswer(0, 'Japanese') }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1.25rem', color: answer[0] == 'Japanese' ? 'blue' : 'black' }}>
								Japanese
							</Button>
							<Typography sx={{ fontWeight: 700 }}>/</Typography>
							<Button variant='text' onClick={() => { changeAnswer(0, 'Chinese') }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1.25rem', color: answer[0] == 'Chinese' ? 'blue' : 'black' }}>
								Chinese
							</Button>
							<Typography sx={{ fontWeight: 700 }}>)</Typography>
						</Box>
					</Box>
					<Box sx={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
						<img style={{ width: '3.5rem', height: '2.25rem' }} src={img2} alt="" />
						<Box sx={{ display: 'flex', alignItems: 'center' }}>
							<Typography sx={{ fontWeight: 400 }}>
								<b>2.</b> Brazil - <b>(</b>
							</Typography>
							<Button variant='text' onClick={() => { changeAnswer(1, 'Brazilian') }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1.25rem', color: answer[1] == 'Brazilian' ? 'blue' : 'black' }}>
								Brazilian
							</Button>
							<Typography sx={{ fontWeight: 700 }}>/</Typography>
							<Button variant='text' onClick={() => { changeAnswer(1, 'Argentinean') }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1.25rem', color: answer[1] == 'Argentinean' ? 'blue' : 'black' }}>
								Argentinean
							</Button>
							<Typography sx={{ fontWeight: 700 }}>)</Typography>
						</Box>
					</Box>
					<Box sx={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
						<img style={{ width: '3.5rem', height: '2.25rem' }} src={img3} alt="" />
						<Box sx={{ display: 'flex', alignItems: 'center' }}>
							<Typography sx={{ fontWeight: 400 }}>
								<b>3.</b> Canada - <b>(</b>
							</Typography>
							<Button variant='text' onClick={() => { changeAnswer(2, 'Canadian') }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1.25rem', color: answer[2] == 'Canadian' ? 'blue' : 'black' }}>
								Canadian
							</Button>
							<Typography sx={{ fontWeight: 700 }}>/</Typography>
							<Button variant='text' onClick={() => { changeAnswer(2, 'American') }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1.25rem', color: answer[2] == 'American' ? 'blue' : 'black' }}>
								American
							</Button>
							<Typography sx={{ fontWeight: 700 }}>)</Typography>
						</Box>
					</Box>
					<Box sx={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
						<img style={{ width: '3.5rem', height: '2.25rem' }} src={img4} alt="" />
						<Box sx={{ display: 'flex', alignItems: 'center' }}>
							<Typography sx={{ fontWeight: 400 }}>
								<b>4.</b> France - <b>(</b>
							</Typography>
							<Button variant='text' onClick={() => { changeAnswer(3, 'French') }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1.25rem', color: answer[3] == 'French' ? 'blue' : 'black' }}>
								French
							</Button>
							<Typography sx={{ fontWeight: 700 }}>/</Typography>
							<Button variant='text' onClick={() => { changeAnswer(3, 'Spanish') }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1.25rem', color: answer[3] == 'Spanish' ? 'blue' : 'black' }}>
								Spanish
							</Button>
							<Typography sx={{ fontWeight: 700 }}>)</Typography>
						</Box>
					</Box>
					<Box sx={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
						<img style={{ width: '3.5rem', height: '2.25rem' }} src={img5} alt="" />
						<Box sx={{ display: 'flex', alignItems: 'center' }}>
							<Typography sx={{ fontWeight: 400 }}>
								<b>5.</b> India - <b>(</b>
							</Typography>
							<Button variant='text' onClick={() => { changeAnswer(4, 'Indian') }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1.25rem', color: answer[4] == 'Indian' ? 'blue' : 'black' }}>
								Indian
							</Button>
							<Typography sx={{ fontWeight: 700 }}>/</Typography>
							<Button variant='text' onClick={() => { changeAnswer(4, 'Indonesian') }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1.25rem', color: answer[4] == 'Indonesian' ? 'blue' : 'black' }}>
								Indonesian
							</Button>
							<Typography sx={{ fontWeight: 700 }}>)</Typography>
						</Box>
					</Box>
				</Box>
				<Box sx={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
					<Box sx={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
						<img style={{ width: '3.5rem', height: '2.25rem' }} src={img6} alt="" />
						<Box sx={{ display: 'flex', alignItems: 'center' }}>
							<Typography sx={{ fontWeight: 400 }}>
								<b>6.</b> Egypt - <b>(</b>
							</Typography>
							<Button variant='text' onClick={() => { changeAnswer(5, 'Egyptian') }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1.25rem', color: answer[5] == 'Egyptian' ? 'blue' : 'black' }}>
								Egyptian
							</Button>
							<Typography sx={{ fontWeight: 700 }}>/</Typography>
							<Button variant='text' onClick={() => { changeAnswer(5, 'Ethiopian') }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1.25rem', color: answer[5] == 'Ethiopian' ? 'blue' : 'black' }}>
								Ethiopian
							</Button>
							<Typography sx={{ fontWeight: 700 }}>)</Typography>
						</Box>
					</Box>
					<Box sx={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
						<img style={{ width: '3.5rem', height: '2.25rem' }} src={img7} alt="" />
						<Box sx={{ display: 'flex', alignItems: 'center' }}>
							<Typography sx={{ fontWeight: 400 }}>
								<b>7.</b> Australia - <b>(</b>
							</Typography>
							<Button variant='text' onClick={() => { changeAnswer(6, 'Australian') }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1.25rem', color: answer[6] == 'Australian' ? 'blue' : 'black' }}>
								Australian
							</Button>
							<Typography sx={{ fontWeight: 700 }}>/</Typography>
							<Button variant='text' onClick={() => { changeAnswer(6, 'Austrian') }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1.25rem', color: answer[6] == 'Austrian' ? 'blue' : 'black' }}>
								Austrian
							</Button>
							<Typography sx={{ fontWeight: 700 }}>)</Typography>
						</Box>
					</Box>
					<Box sx={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
						<img style={{ width: '3.5rem', height: '2.25rem' }} src={img8} alt="" />
						<Box sx={{ display: 'flex', alignItems: 'center' }}>
							<Typography sx={{ fontWeight: 400 }}>
								<b>8.</b> Russia - <b>(</b>
							</Typography>
							<Button variant='text' onClick={() => { changeAnswer(7, 'Russian') }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1.25rem', color: answer[7] == 'Russian' ? 'blue' : 'black' }}>
								Russian
							</Button>
							<Typography sx={{ fontWeight: 700 }}>/</Typography>
							<Button variant='text' onClick={() => { changeAnswer(7, 'Romanian') }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1.25rem', color: answer[7] == 'Romanian' ? 'blue' : 'black' }}>
								Romanian
							</Button>
							<Typography sx={{ fontWeight: 700 }}>)</Typography>
						</Box>
					</Box>
					<Box sx={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
						<img style={{ width: '3.5rem', height: '2.25rem' }} src={img9} alt="" />
						<Box sx={{ display: 'flex', alignItems: 'center' }}>
							<Typography sx={{ fontWeight: 400 }}>
								<b>9.</b> Italy - <b>(</b>
							</Typography>
							<Button variant='text' onClick={() => { changeAnswer(8, 'Italian') }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1.25rem', color: answer[8] == 'Italian' ? 'blue' : 'black' }}>
								Italian
							</Button>
							<Typography sx={{ fontWeight: 700 }}>/</Typography>
							<Button variant='text' onClick={() => { changeAnswer(8, 'Irish') }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1.25rem', color: answer[8] == 'Irish' ? 'blue' : 'black' }}>
								Irish
							</Button>
							<Typography sx={{ fontWeight: 700 }}>)</Typography>
						</Box>
					</Box>
					<Box sx={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
						<img style={{ width: '3.5rem', height: '2.25rem' }} src={img10} alt="" />
						<Box sx={{ display: 'flex', alignItems: 'center' }}>
							<Typography sx={{ fontWeight: 400 }}>
								<b>10.</b> Kenya - <b>(</b>
							</Typography>
							<Button variant='text' onClick={() => { changeAnswer(9, 'Kenyan') }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1.25rem', color: answer[9] == 'Kenyan' ? 'blue' : 'black' }}>
								Kenyan
							</Button>
							<Typography sx={{ fontWeight: 700 }}>/</Typography>
							<Button variant='text' onClick={() => { changeAnswer(9, 'Korean') }} sx={{ fontSize: '16px', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', height: '1.25rem', color: answer[9] == 'Korean' ? 'blue' : 'black' }}>
								Korean
							</Button>
							<Typography sx={{ fontWeight: 700 }}>)</Typography>
						</Box>
					</Box>
				</Box>
			</Box>

		</Box>
	)
}