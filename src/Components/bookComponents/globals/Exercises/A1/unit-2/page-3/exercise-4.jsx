import * as React from 'react'
import Box from '@mui/material/Box'
import {Typography} from '@mui/material'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'

const formId = 'a1-u2-p3-e4'
const exerciseNum = '4'
const exerciseTitle = '4.- Replace the nouns with the correct personal pronoun'

export default function BasicModal({ exercise }) {
	
	const [open, setOpen] = React.useState(false)
	const handleClose = () => setOpen(false)
	const handleClick = () => setOpen(true)

	return (
		<ModalContainer
		open={open}
		handleClick={handleClick}
		handleClose={handleClose}
		exercise={exercise}
		exerciseTitle={exerciseTitle}
		Content={Content}
		formId={formId}
		exerciseNum={exerciseNum}
		sx={{ overflow: 'hidden' }}
	/>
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
	}
	const changeAnswer = (index, ans) => {
		if (ans.length == 0) {
			actualAnswer[index] = null
		} else {
			actualAnswer[index] = ans
		}		
	}
	return (
		<Box sx={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', paddingLeft: '3rem',paddingY:'2rem' }}>
			<Box sx={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
				<Typography sx={{fontWeight: 700, lineHeight: '1rem' }}>1. (John)</Typography>
				<input maxLength='12' onChange={e=>changeAnswer(1,e.target.value)} type="text" style={{ border: 0, borderBottom: '1px solid black',outline:'none',textAlign:'center',fontSize:'1rem',fontWeight:400,fontFamily:'Montserrat' }} />
				<Typography sx={{  fontWeight: 400, lineHeight: '1rem' }}>is from Canada</Typography>
			</Box>
			<Box sx={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
				<Typography sx={{  lineHeight: '1rem' }}><b>2.</b> I see <b>(Mary and John)</b></Typography>
				<input maxLength='12' onChange={e=>changeAnswer(2,e.target.value)} type="text" style={{ border: 0, borderBottom: '1px solid black',outline:'none',textAlign:'center',fontSize:'1rem',fontWeight:400,fontFamily:'Montserrat' }} />
				<Typography sx={{  fontWeight: 400, lineHeight: '1rem' }}>at the park</Typography>
			</Box>
			<Box sx={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
				<Typography sx={{  fontWeight: 700, lineHeight: '1rem' }}>3. (Lisa)</Typography>
				<input maxLength='12' onChange={e=>changeAnswer(3,e.target.value)} type="text" style={{ border: 0, borderBottom: '1px solid black',outline:'none',textAlign:'center',fontSize:'1rem',fontWeight:400,fontFamily:'Montserrat' }} />
				<Typography sx={{  fontWeight: 400, lineHeight: '1rem' }}>has a book</Typography>
			</Box>
			<Box sx={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
				<Typography sx={{  fontWeight: 700, lineHeight: '1rem' }}>4. (The Dog)</Typography>
				<input maxLength='12' onChange={e=>changeAnswer(4,e.target.value)} type="text" style={{ border: 0, borderBottom: '1px solid black',outline:'none',textAlign:'center',fontSize:'1rem',fontWeight:400,fontFamily:'Montserrat' }} />
				<Typography sx={{  fontWeight: 400, lineHeight: '1rem' }}>is big</Typography>
			</Box>
			<Box sx={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
				<Typography sx={{  fontWeight: 700, lineHeight: '1rem' }}>5. (My parents)</Typography>
				<input maxLength='12' onChange={e=>changeAnswer(5,e.target.value)} type="text" style={{ border: 0, borderBottom: '1px solid black',outline:'none',textAlign:'center',fontSize:'1rem',fontWeight:400,fontFamily:'Montserrat' }} />
				<Typography sx={{  fontWeight: 400, lineHeight: '1rem' }}>are nice</Typography>
			</Box>
			<Box sx={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
				<Typography sx={{  fontWeight: 700, lineHeight: '1rem' }}>6. (Tom and I)</Typography>
				<input maxLength='12' onChange={e=>changeAnswer(6,e.target.value)} type="text" style={{ border: 0, borderBottom: '1px solid black',outline:'none',textAlign:'center',fontSize:'1rem',fontWeight:400,fontFamily:'Montserrat' }} />
				<Typography sx={{  fontWeight: 400, lineHeight: '1rem' }}>are friends</Typography>
			</Box>
		</Box>
	)
}