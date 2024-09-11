import Box from '@mui/material/Box'
import Modal from '@mui/material/Modal'
import * as React from 'react'
import QuizIcon from '@mui/icons-material/Quiz'
import { MenuItem, ListItemIcon, ListItemText, Typography, Button } from '@mui/material'
<<<<<<< HEAD
import australia from '../../../../../../../assets/modalMedia/A1/unit-1/exercise8/1.png'
import mexico from '../../../../../../../assets/modalMedia/A1/unit-1/exercise8/2.png'
import switzerland from '../../../../../../../assets/modalMedia/A1/unit-1/exercise8/3.png'
import canada from '../../../../../../../assets/modalMedia/A1/unit-1/exercise8/4.png'
import japan from '../../../../../../../assets/modalMedia/A1/unit-1/exercise8/5.png'
import brazil from '../../../../../../../assets/modalMedia/A1/unit-1/exercise8/6.png'
import egypt from '../../../../../../../assets/modalMedia/A1/unit-1/exercise8/7.png'
import italy from '../../../../../../../assets/modalMedia/A1/unit-1/exercise8/8.png'
import india from '../../../../../../../assets/modalMedia/A1/unit-1/exercise8/9.png'
import kenya from '../../../../../../../assets/modalMedia/A1/unit-1/exercise8/10.png'
=======
import australia from '@/assets/modalMedia/A1/unit-1/exercise8/1.png'
import mexico from '@/assets/modalMedia/A1/unit-1/exercise8/2.png'
import switzerland from '@/assets/modalMedia/A1/unit-1/exercise8/3.png'
import canada from '@/assets/modalMedia/A1/unit-1/exercise8/4.png'
import japan from '@/assets/modalMedia/A1/unit-1/exercise8/5.png'
import brazil from '@/assets/modalMedia/A1/unit-1/exercise8/6.png'
import egypt from '@/assets/modalMedia/A1/unit-1/exercise8/7.png'
import italy from '@/assets/modalMedia/A1/unit-1/exercise8/8.png'
import india from '@/assets/modalMedia/A1/unit-1/exercise8/9.png'
import kenya from '@/assets/modalMedia/A1/unit-1/exercise8/10.png'
import audio from '@/assets/modalMedia/A1/unit-1/exercise8/audio.mp3'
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
				<ModalExercises close={handleClose} Content={Content} exerciseTitle={'8. Pronunciation Exercise: Stressed Syllables'} />
			</Modal>
		</>
	)
}

export function Content() {

	let url = 'https://drive.google.com/uc?export=download&id=1qXRrig7oSlRsWDaIo7gQHCsLgNWgYeVY'
	return (
<<<<<<< HEAD
		<Box sx={{ display: 'flex', flexDirection: 'column',alignItems:'center',  gap: '3rem', paddingY:'2rem'}}>
			<Typography sx={{ fontSize: '1rem', fontWeight: 400, paddingLeft: '2rem',lineHeight:'1.25rem' }}>
				Listen carefully and repeat the names of these countries. Pay close attention to the stressed syllables, which are marked in bold.
			</Typography>
			<audio style={{width:'35.75rem'}} controls>
				<source src='https://drive.google.com/uc?export=download&id=1qXRrig7oSlRsWDaIo7gQHCsLgNWgYeVY' type="audio/mp3" />
				Tu navegador no soporta la reproducción de audio.
			</audio>

			<Box sx={{ display: 'flex',flexWrap:'wrap',columnGap:'1rem',rowGap:'3rem',justifyContent:'center',width:'45rem' }}>

				<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'end', gap: '0.25rem',width:'8rem' }}>
=======
		<Box sx={{ display: 'flex', flexDirection: 'column',alignItems:'center', paddingLeft: '2rem', gap: '3rem', paddingTop: '1rem', paddingBottom: '2rem' }}>
			<Typography sx={{ fontSize: '1rem', fontWeight: 400, lineHeight: '1.25rem' }}>
				Listen carefully and repeat the names of these countries. Pay close attention to the stressed syllables, which are marked in bold.
			</Typography>
			<audio style={{width:'35.75rem'}} controls>
				<source src={audio} type="audio/mp3" />
				Tu navegador no soporta la reproducción de audio.
			</audio>

			<Box sx={{ display: 'flex',flexWrap:'wrap',columnGap:'1rem',rowGap:'2rem',justifyContent:'center' }}>

				<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'end', gap: '0.25rem' }}>
>>>>>>> 9838cbd6d54e44f168e7a076cedd0993049add3d
					<img style={{ width: '4.375rem', height: '4.25rem',marginRight:'1rem' }} src={australia} alt="" />
					<Box sx={{ width: '7rem', height: '2.5rem', borderRadius: '1.25rem', border: '1px solid #000000', paddingLeft: '0.75rem', display: 'flex', alignItems: 'center' }}>
						<Typography sx={{ fontSize: '0.875rem', fontWeight: 400, lineHeight: '1rem' }}>
							<b>1. Aus</b>tralia
						</Typography>
					</Box>
				</Box>
<<<<<<< HEAD
				<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'end', gap: '0.25rem',width:'8rem' }}>
=======
				<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'end', gap: '0.25rem' }}>
>>>>>>> 9838cbd6d54e44f168e7a076cedd0993049add3d
					<img style={{ width: '4.375rem', height: '4.25rem',marginRight:'1rem' }} src={mexico} alt="" />
					<Box sx={{ width: '7rem', height: '2.5rem', borderRadius: '1.25rem', border: '1px solid #000000', paddingLeft: '0.75rem', display: 'flex', alignItems: 'center' }}>
						<Typography sx={{ fontSize: '0.875rem', fontWeight: 400, lineHeight: '1rem' }}>
							<b>2. Mex</b>ico
						</Typography>
					</Box>
				</Box>
<<<<<<< HEAD
				<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'end', gap: '0.25rem',width:'8rem' }}>
=======
				<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'end', gap: '0.25rem' }}>
>>>>>>> 9838cbd6d54e44f168e7a076cedd0993049add3d
					<img style={{ width: '4.375rem', height: '4.25rem',marginRight:'1rem' }} src={switzerland} alt="" />
					<Box sx={{ width: '7rem', height: '2.5rem', borderRadius: '1.25rem', border: '1px solid #000000', paddingLeft: '0.75rem', display: 'flex', alignItems: 'center' }}>
						<Typography sx={{ fontSize: '0.875rem', fontWeight: 400, lineHeight: '1rem' }}>
							<b>3.</b> Switzer<b>land</b>
						</Typography>
					</Box>
				</Box>
<<<<<<< HEAD
				<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'end', gap: '0.25rem',width:'8rem' }}>
=======
				<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'end', gap: '0.25rem' }}>
>>>>>>> 9838cbd6d54e44f168e7a076cedd0993049add3d
					<img style={{ width: '4.375rem', height: '4.25rem',marginRight:'1rem' }} src={canada} alt="" />
					<Box sx={{ width: '7rem', height: '2.5rem', borderRadius: '1.25rem', border: '1px solid #000000', paddingLeft: '0.75rem', display: 'flex', alignItems: 'center' }}>
						<Typography sx={{ fontSize: '0.875rem', fontWeight: 400, lineHeight: '1rem' }}>
							<b>4. Can</b>ada
						</Typography>
					</Box>
				</Box>
<<<<<<< HEAD
				<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'end', gap: '0.25rem',width:'8rem' }}>
=======
				<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'end', gap: '0.25rem' }}>
>>>>>>> 9838cbd6d54e44f168e7a076cedd0993049add3d
					<img style={{ width: '4.375rem', height: '4.25rem',marginRight:'1rem' }} src={japan} alt="" />
					<Box sx={{ width: '7rem', height: '2.5rem', borderRadius: '1.25rem', border: '1px solid #000000', paddingLeft: '0.75rem', display: 'flex', alignItems: 'center' }}>
						<Typography sx={{ fontSize: '0.875rem', fontWeight: 400, lineHeight: '1rem' }}>
							<b>5. Ja</b>pan
						</Typography>
					</Box>
				</Box>
<<<<<<< HEAD
				<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'end', gap: '0.25rem',width:'8rem' }}>
=======
				<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'end', gap: '0.25rem' }}>
>>>>>>> 9838cbd6d54e44f168e7a076cedd0993049add3d
					<img style={{ width: '4.375rem', height: '4.25rem',marginRight:'1rem' }} src={brazil} alt="" />
					<Box sx={{ width: '7rem', height: '2.5rem', borderRadius: '1.25rem', border: '1px solid #000000', paddingLeft: '0.75rem', display: 'flex', alignItems: 'center' }}>
						<Typography sx={{ fontSize: '0.875rem', fontWeight: 400, lineHeight: '1rem' }}>
							<b>6. Bra</b>zil
						</Typography>
					</Box>
				</Box>
<<<<<<< HEAD
				<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'end', gap: '0.25rem',width:'8rem' }}>
=======
				<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'end', gap: '0.25rem' }}>
>>>>>>> 9838cbd6d54e44f168e7a076cedd0993049add3d
					<img style={{ width: '4.375rem', height: '4.25rem',marginRight:'1rem' }} src={egypt} alt="" />
					<Box sx={{ width: '7rem', height: '2.5rem', borderRadius: '1.25rem', border: '1px solid #000000', paddingLeft: '0.75rem', display: 'flex', alignItems: 'center' }}>
						<Typography sx={{ fontSize: '0.875rem', fontWeight: 400, lineHeight: '1rem' }}>
							<b>7. E</b>gypt
						</Typography>
					</Box>
				</Box>
<<<<<<< HEAD
				<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'end', gap: '0.25rem',width:'8rem' }}>
=======
				<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'end', gap: '0.25rem' }}>
>>>>>>> 9838cbd6d54e44f168e7a076cedd0993049add3d
					<img style={{ width: '4.375rem', height: '4.25rem',marginRight:'1rem' }} src={italy} alt="" />
					<Box sx={{ width: '7rem', height: '2.5rem', borderRadius: '1.25rem', border: '1px solid #000000', paddingLeft: '0.75rem', display: 'flex', alignItems: 'center' }}>
						<Typography sx={{ fontSize: '0.875rem', fontWeight: 400, lineHeight: '1rem' }}>
							<b>8. It</b>aly
						</Typography>
					</Box>
				</Box>
<<<<<<< HEAD
				<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'end', gap: '0.25rem',width:'8rem' }}>
=======
				<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'end', gap: '0.25rem' }}>
>>>>>>> 9838cbd6d54e44f168e7a076cedd0993049add3d
					<img style={{ width: '4.375rem', height: '4.25rem',marginRight:'1rem' }} src={india} alt="" />
					<Box sx={{ width: '7rem', height: '2.5rem', borderRadius: '1.25rem', border: '1px solid #000000', paddingLeft: '0.75rem', display: 'flex', alignItems: 'center' }}>
						<Typography sx={{ fontSize: '0.875rem', fontWeight: 400, lineHeight: '1rem' }}>
							<b>9. In</b>dia
						</Typography>
					</Box>
				</Box>
				<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'end', gap: '0.25rem' }}>
					<img style={{ width: '4.375rem', height: '4.25rem',marginRight:'1rem' }} src={kenya } alt="" />
					<Box sx={{ width: '7rem', height: '2.5rem', borderRadius: '1.25rem', border: '1px solid #000000', paddingLeft: '0.75rem', display: 'flex', alignItems: 'center' }}>
						<Typography sx={{ fontSize: '0.875rem', fontWeight: 400, lineHeight: '1rem' }}>
							<b>10. Ken</b>ya
						</Typography>
					</Box>
				</Box>
			</Box>

		</Box>
	)
}