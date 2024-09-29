import Box from '@mui/material/Box'
import { useState } from 'react'
import img1 from '@/assets/modalMedia/A1/unit-4/page-3/img1.webp'
import img2 from '@/assets/modalMedia/A1/unit-4/page-3/img2.webp'
import img3 from '@/assets/modalMedia/A1/unit-4/page-3/img3.webp'
//Falta el audio correspondiente desde assets
import AudioPlayer from '@/Components/bookComponents/globals/AudioPlayer'
import audioModal from '@/assets/modalMedia/A1/unit-4/audios/A1_Unit_4_Modal_2.mp3'
import { ModalStyle } from '../../../ModalStyle'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import { Stack, Typography } from '@mui/material'

const formId = 'a1-u4-p3-e4'
const exerciseNum = 4
const exerciseTitle = '4.- Pronunciation exercise: sentence stress'

export default function BasicModal({ exercise }) {
	const [open, setOpen] = useState(false)
	const handleClose = () => setOpen(false)
	const handleClick = () => setOpen(true)
	return (
		<>
			<ModalContainer
				open={open}
				handleClick={handleClick}
				handleClose={handleClose}
				exercise={exercise}
				exerciseTitle={exerciseTitle}
				Content={Content}
				formId={formId}
				exerciseNum={exerciseNum}
			/>
		</>
	)
}

export function Content() {
	return (
        <Stack sx={ModalStyle.stackContainerScroll}>
		<Box sx={{display: 'flex', flexDirection: 'column', gap: '2rem', paddingTop: '1rem', paddingBottom: '2rem' }}>
			<Typography sx={{ fontSize: '16px', fontWeight: 400, paddingLeft: '2rem', width: '100%' }}>
				Listen and repeat sentences, focusing on stressing the key word. (e.g, 'I cook dinner every nigth')
			</Typography>
			<Box sx={{display:'flex',flexDirection:'column',alignItems:'center', justifyContent:'center' , gap:'5rem'}}>
				<Box sx={{display:'flex',gap:'6rem'}}>
					<Box sx={{display:'flex',flexDirection:'column',gap:'3rem',width:'19.25rem'}}>
                        <img style={{width:'55%',height:'6rem'}} src={img1} alt="exercise 4" />
						<audio controls style={{width:'100%',height:'3.25rem'}} src=""></audio>
						<Box sx={{display:'flex',justifyContent:'space-between',alignItems:'end'}}>
							<Typography sx={{fontWeight: 400,fontSize:'15px',height:'1.125rem'}}>
								1. 'We always go to the park on Sundays':
							</Typography>
						</Box>
					</Box>
					<Box sx={{display:'flex',flexDirection:'column', alignItems:'center', justifyContent:'center' ,gap:'3rem',width:'19.25rem'}}>
                        <img style={{width:'55%',height:'6rem'}} src={img2} alt="exercise 4" />
						<audio controls style={{width:'100%',height:'3.25rem'}} src=""></audio>
						<Box sx={{display:'flex',justifyContent:'space-between',alignItems:'end'}}>
							<Typography sx={{fontWeight:400,fontSize:'15px',height:'1.125rem'}}>
								2. 'She reads a book before bedtime every night'
							</Typography>
						</Box>
					</Box>
				</Box>
				<Box sx={{display:'flex',gap:'6rem'}}>
					<Box sx={{display:'flex',flexDirection:'column',alignItems:'center', justifyContent:'center' ,gap:'3rem',width:'19.25rem'}}>
                        <img style={{width:'55%',height:'6rem'}} src={img3} alt="exercise 4" />
						<audio controls style={{width:'100%',height:'3.25rem'}} src=""></audio>
						<Box sx={{display:'flex',justifyContent:'space-between',alignItems:'end'}}>
							<Typography sx={{fontWeight:400,fontSize:'15px',height:'1.125rem'}}>
								3. 'he buys fresh fruit from the market each morning'
							</Typography>
						</Box>
					</Box>
				</Box>
			</Box>


		</Box>
        </Stack>
	)
}
