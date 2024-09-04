import Box from '@mui/material/Box'
import Modal from '@mui/material/Modal'
import * as React from 'react'
import QuizIcon from '@mui/icons-material/Quiz'
import { MenuItem, ListItemIcon, ListItemText, Typography, Button } from '@mui/material'
import img1 from '../../../../../../../assets/modalMedia/A1/unit-2/exercise-5/1.png'
import img2 from '../../../../../../../assets/modalMedia/A1/unit-2/exercise-5/2.png'
import img3 from '../../../../../../../assets/modalMedia/A1/unit-2/exercise-5/3.png'
import img4 from '../../../../../../../assets/modalMedia/A1/unit-2/exercise-5/4.png'
import img5 from '../../../../../../../assets/modalMedia/A1/unit-2/exercise-5/5.png'
import img6 from '../../../../../../../assets/modalMedia/A1/unit-2/exercise-5/6.png'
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
				<ModalExercises close={handleClose} Content={Content} exerciseTitle={'5.- Choose the Correct Possessive Adjective:'} />
			</Modal>
		</>
	)
}

export function Content() {

	const [answer, setAnswer] = useState([])

	const changeAnswer = (index, ans) => {
		let arrayAnswers = [...answer]
		arrayAnswers[index] = ans
		setAnswer(arrayAnswers)
		console.log(answer);
	}
	return (
		<Box sx={{ display: 'flex', width: '100%',columnGap:'1rem', rowGap: '3rem', paddingY: '2rem',flexWrap:'wrap',justifyContent:'center' }}>
			<Box sx={{display:'flex',flexDirection:'column',alignItems:'center',gap:'0.5rem',width:'16rem'}}>
				<Box sx={{display:'flex',alignItems:'center'}}>
					<Typography sx={{fontSize:'1rem',fontWeight:400,lineHeight:'1.25rem'}}><b>1.</b> This is <b>(</b></Typography>
					<Button variant='text' onClick={() => { changeAnswer(1,'my') }} sx={{ fontSize: '1rem', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: answer[1]=='my' ? 'blue': 'black', height: '1.25rem',minWidth:'1rem',paddingX:'2px' }}>my</Button>
					<Typography sx={{fontSize:'1rem',fontWeight:700,lineHeight:'1.25rem'}}>/</Typography>
					<Button variant='text' onClick={() => { changeAnswer(1,'your') }} sx={{ fontSize: '1rem', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: answer[1]=='your' ? 'blue': 'black', height: '1.25rem',minWidth:'1rem',paddingX:'2px' }}>your</Button>
					<Typography sx={{fontSize:'1rem',fontWeight:400,lineHeight:'1.25rem'}}><b>)</b> jacket</Typography>
				</Box>
				<img style={{width:'10.375rem',height:'6.6875rem'}} src={img1} alt="" />
			</Box>
			<Box sx={{display:'flex',flexDirection:'column',alignItems:'center',gap:'0.5rem',width:'16rem'}}>
				<Box sx={{display:'flex',alignItems:'center'}}>
					<Typography sx={{fontSize:'1rem',fontWeight:700,lineHeight:'1.25rem'}}>2. (</Typography>
					<Button variant='text' onClick={() => { changeAnswer(2,'Their') }} sx={{ fontSize: '1rem', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: answer[2]=='Their' ? 'blue': 'black', height: '1.25rem',minWidth:'1rem',paddingX:'2px' }}>Their</Button>
					<Typography sx={{fontSize:'1rem',fontWeight:700,lineHeight:'1.25rem'}}>/</Typography>
					<Button variant='text' onClick={() => { changeAnswer(2,'Our') }} sx={{ fontSize: '1rem', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: answer[2]=='Our' ? 'blue': 'black', height: '1.25rem',minWidth:'1rem',paddingX:'2px' }}>Our</Button>
					<Typography sx={{fontSize:'1rem',fontWeight:400,lineHeight:'1.25rem'}}><b>)</b> cat is small.</Typography>
				</Box>
				<img style={{width:'10.375rem',height:'6.6875rem'}} src={img2} alt="" />
			</Box>
			<Box sx={{display:'flex',flexDirection:'column',alignItems:'center',gap:'0.5rem',width:'16rem'}}>
				<Box sx={{display:'flex',alignItems:'center'}}>
					<Typography sx={{fontSize:'1rem',fontWeight:700,lineHeight:'1.25rem'}}>3. (</Typography>
					<Button variant='text' onClick={() => { changeAnswer(3,'His') }} sx={{ fontSize: '1rem', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: answer[3]=='His' ? 'blue': 'black', height: '1.25rem',minWidth:'1rem',paddingX:'2px' }}>His</Button>
					<Typography sx={{fontSize:'1rem',fontWeight:700,lineHeight:'1.25rem'}}>/</Typography>
					<Button variant='text' onClick={() => { changeAnswer(3,'Her') }} sx={{ fontSize: '1rem', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: answer[3]=='Her' ? 'blue': 'black', height: '1.25rem',minWidth:'1rem',paddingX:'2px' }}>Her</Button>
					<Typography sx={{fontSize:'1rem',fontWeight:400,lineHeight:'1.25rem'}}><b>)</b> ball is red.</Typography>
				</Box>
				<img style={{width:'10.375rem',height:'6.6875rem'}} src={img3} alt="" />
			</Box>
			<Box sx={{display:'flex',flexDirection:'column',alignItems:'center',gap:'0.5rem',width:'16rem'}}>
				<Box sx={{display:'flex',alignItems:'center'}}>
					<Typography sx={{fontSize:'1rem',fontWeight:700,lineHeight:'1.25rem'}}>4. (</Typography>
					<Button variant='text' onClick={() => { changeAnswer(4,'Your') }} sx={{ fontSize: '1rem', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: answer[4]=='Your' ? 'blue': 'black', height: '1.25rem',minWidth:'1rem',paddingX:'2px' }}>Your</Button>
					<Typography sx={{fontSize:'1rem',fontWeight:700,lineHeight:'1.25rem'}}>/</Typography>
					<Button variant='text' onClick={() => { changeAnswer(4,'Their') }} sx={{ fontSize: '1rem', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: answer[4]=='Their' ? 'blue': 'black', height: '1.25rem',minWidth:'1rem',paddingX:'2px' }}>Their</Button>
					<Typography sx={{fontSize:'1rem',fontWeight:400,lineHeight:'1.25rem'}}><b>)</b> book is new.</Typography>
				</Box>
				<img style={{width:'10.375rem',height:'6.6875rem'}} src={img4} alt="" />
			</Box>
			<Box sx={{display:'flex',flexDirection:'column',alignItems:'center',gap:'0.5rem',width:'16rem'}}>
				<Box sx={{display:'flex',alignItems:'center'}}>
					<Typography sx={{fontSize:'1rem',fontWeight:700,lineHeight:'1.25rem'}}>5. (</Typography>
					<Button variant='text' onClick={() => { changeAnswer(5,'My') }} sx={{ fontSize: '1rem', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: answer[5]=='My' ? 'blue': 'black', height: '1.25rem',minWidth:'1rem',paddingX:'2px' }}>My</Button>
					<Typography sx={{fontSize:'1rem',fontWeight:700,lineHeight:'1.25rem'}}>/</Typography>
					<Button variant='text' onClick={() => { changeAnswer(5,'Our') }} sx={{ fontSize: '1rem', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: answer[5]=='Our' ? 'blue': 'black', height: '1.25rem',minWidth:'1rem',paddingX:'2px' }}>Our</Button>
					<Typography sx={{fontSize:'1rem',fontWeight:400,lineHeight:'1.25rem'}}><b>)</b>  teacher is good.</Typography>
				</Box>
				<img style={{width:'10.375rem',height:'6.6875rem'}} src={img5} alt="" />
			</Box>
			<Box sx={{display:'flex',flexDirection:'column',alignItems:'center',gap:'0.5rem',width:'16rem'}}>
				<Box sx={{display:'flex',alignItems:'center'}}>
					<Typography sx={{fontSize:'1rem',fontWeight:700,lineHeight:'1.25rem'}}>6. (</Typography>
					<Button variant='text' onClick={() => { changeAnswer(6,'Her') }} sx={{ fontSize: '1rem', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: answer[6]=='Her' ? 'blue': 'black', height: '1.25rem',minWidth:'1rem',paddingX:'2px' }}>Her</Button>
					<Typography sx={{fontSize:'1rem',fontWeight:700,lineHeight:'1.25rem'}}>/</Typography>
					<Button variant='text' onClick={() => { changeAnswer(6,'Their') }} sx={{ fontSize: '1rem', fontWeight: 700, bgcolor: 'white', boxShadow: 'none', color: answer[6]=='Their' ? 'blue': 'black', height: '1.25rem',minWidth:'1rem',paddingX:'2px' }}>Their</Button>
					<Typography sx={{fontSize:'1rem',fontWeight:400,lineHeight:'1.25rem'}}><b>)</b> shoes are blue.</Typography>
				</Box>
				<img style={{width:'10.375rem',height:'6.6875rem'}} src={img6} alt="" />
			</Box>
		</Box>
	)
}