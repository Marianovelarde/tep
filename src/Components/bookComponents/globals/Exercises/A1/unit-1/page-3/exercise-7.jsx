import Box from '@mui/material/Box'
import {  Typography} from '@mui/material'
import ModalContainer from '@/Components/ModalExercises/ModalContainer';
import { useState } from 'react'

const formId = 'a1-u1-p3-e7'
const exerciseNum = 7
const exerciseTitle = '7.- Grammar exercise'

export default function BasicModal({ exercise }) {
	// ESTO ES UN EJEMPLO
	const [open, setOpen] = useState(false)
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

	return (
		<Box sx={{ display: 'flex', flexDirection: 'column', paddingLeft: '2rem', gap: '2rem', paddingTop: '1rem', paddingBottom: '2rem' }}>
			<Typography sx={{ fontSize: '1rem', fontWeight: 400 }}>
				Fill in the Blanks with 'am', 'is', or 'are'
			</Typography>
			<ul style={{display:'flex',flexDirection:'column',gap:'1rem',paddingLeft: '1.5rem'}}>
				<li style={{display:'flex',alignItems:'end',gap:'0.25rem'}}>
					<Typography sx={{ fontWeight: 400, lineHeight: '1.25rem' }}>I</Typography>
					<input style={{ border: '0', borderBottom: '1px solid black', outline: 'none', fontSize: '1rem', width: '8rem', textAlign: 'center' }} type="text" />
					<Typography sx={{ fontWeight: 400, lineHeight: '1.25rem' }}>from Italy.</Typography>
				</li>
				<li style={{display:'flex',alignItems:'end',gap:'0.25rem'}}>
					<Typography sx={{ fontWeight: 400, lineHeight: '1.25rem' }}>He</Typography>
					<input style={{ border: '0', borderBottom: '1px solid black', outline: 'none', fontSize: '1rem', width: '8rem', textAlign: 'center' }} type="text" />
					<Typography sx={{ fontWeight: 400, lineHeight: '1.25rem' }}>from China.</Typography>
				</li>
				<li style={{display:'flex',alignItems:'end',gap:'0.25rem'}}>
					<Typography sx={{ fontWeight: 400, lineHeight: '1.25rem' }}>They</Typography>
					<input style={{ border: '0', borderBottom: '1px solid black', outline: 'none', fontSize: '1rem', width: '8rem', textAlign: 'center' }} type="text" />
					<Typography sx={{ fontWeight: 400, lineHeight: '1.25rem' }}>from Germany.</Typography>
				</li>
				<li style={{display:'flex',alignItems:'end',gap:'0.25rem'}}>
					<Typography sx={{ fontWeight: 400, lineHeight: '1.25rem' }}>We</Typography>
					<input style={{ border: '0', borderBottom: '1px solid black', outline: 'none', fontSize: '1rem', width: '8rem', textAlign: 'center' }} type="text" />
					<Typography sx={{ fontWeight: 400, lineHeight: '1.25rem' }}>students at the university.</Typography>
				</li>
				<li style={{display:'flex',alignItems:'end',gap:'0.25rem'}}>
					<Typography sx={{ fontWeight: 400, lineHeight: '1.25rem' }}>She</Typography>
					<input style={{ border: '0', borderBottom: '1px solid black', outline: 'none', fontSize: '1rem', width: '8rem', textAlign: 'center' }} type="text" />
					<Typography sx={{ fontWeight: 400, lineHeight: '1.25rem' }}>a teacher.</Typography>
				</li>
				<li style={{display:'flex',alignItems:'end',gap:'0.25rem'}}>
					<Typography sx={{ fontWeight: 400, lineHeight: '1.25rem' }}>The books</Typography>
					<input style={{ border: '0', borderBottom: '1px solid black', outline: 'none', fontSize: '1rem', width: '8rem', textAlign: 'center' }} type="text" />
					<Typography sx={{ fontWeight: 400, lineHeight: '1.25rem' }}>on the table.</Typography>
				</li>
				<li style={{display:'flex',alignItems:'end',gap:'0.25rem'}}>
					<Typography sx={{ fontWeight: 400, lineHeight: '1.25rem' }}>You</Typography>
					<input style={{ border: '0', borderBottom: '1px solid black', outline: 'none', fontSize: '1rem', width: '8rem', textAlign: 'center' }} type="text" />
					<Typography sx={{ fontWeight: 400, lineHeight: '1.25rem' }}>Mexican.</Typography>
				</li>
			</ul>
	
		</Box>
	)
}