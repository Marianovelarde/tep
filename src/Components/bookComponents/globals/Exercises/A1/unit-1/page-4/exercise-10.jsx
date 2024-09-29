import Box from '@mui/material/Box'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import * as React from 'react'
import { Typography} from '@mui/material'
import audio from '../../../../../../../assets/modalMedia/A1/unit-1/exercise10/track.mp3'
import AudioPlayer from '@/Components/bookComponents/globals/AudioPlayer'

const formId = 'a1-u1-p4-e10'
const exerciseNum = 10
const exerciseTitle = '10.- Listening exercise: Indentify nationalities'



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

	const actualAnswer={
		1:null,
		2:null,
		3:null,
		4:null
	}

	const changeAnswer = (index, ans) => {
		if (ans.length == 0) {
			actualAnswer[index] = null
		} else {
			actualAnswer[index] = ans
		}						
	}
	return (
		<Box sx={{ display: 'flex', flexDirection: 'column', gap: '2rem', paddingTop: '1rem', paddingBottom: '2rem' }}>
			<Typography sx={{ fontSize: '16px', fontWeight: 400, paddingLeft: '2rem', width: '100%' }}>
				Listen to audio clips of people introducing themselves. Write down their nationalities.
			</Typography>
			
			<Box sx={{display:'flex',flexDirection:'column',gap:'5rem'}}>
				<Box sx={{display:'flex',gap:'8rem'}}>
					<Box sx={{display:'flex',flexDirection:'column',gap:'3rem',width:'19.25rem'}}>
					<AudioPlayer archive={audio} />
						<Box sx={{display:'flex',justifyContent:'space-between',alignItems:'end'}}>
							<Typography sx={{fontWeight:700,fontSize:'15px',height:'1.125rem'}}>
								1. Nationality:
							</Typography>
							<input type="text" style={{width:'10.625rem',border:0,borderBottom:'1px solid #000000',outline:'none'}} />
						</Box>
					</Box>
					<Box sx={{display:'flex',flexDirection:'column',gap:'3rem',width:'19.25rem'}}>
					<AudioPlayer archive={audio} />
						<Box sx={{display:'flex',justifyContent:'space-between',alignItems:'end'}}>
							<Typography sx={{fontWeight:700,fontSize:'15px',height:'1.125rem'}}>
								2. Nationality:
							</Typography>
							<input type="text" style={{width:'10.625rem',border:0,borderBottom:'1px solid #000000',outline:'none'}} />
						</Box>
					</Box>
				</Box>
				<Box sx={{display:'flex',gap:'8rem'}}>
					<Box sx={{display:'flex',flexDirection:'column',gap:'3rem',width:'19.25rem'}}>
					<AudioPlayer archive={audio} />
						<Box sx={{display:'flex',justifyContent:'space-between',alignItems:'end'}}>
							<Typography sx={{fontWeight:700,fontSize:'15px',height:'1.125rem'}}>
								3. Nationality:
							</Typography>
							<input type="text" style={{width:'10.625rem',border:0,borderBottom:'1px solid #000000',outline:'none'}} />
						</Box>
					</Box>
					<Box sx={{display:'flex',flexDirection:'column',gap:'3rem',width:'19.25rem'}}>
					<AudioPlayer archive={audio} />
						<Box sx={{display:'flex',justifyContent:'space-between',alignItems:'end'}}>
							<Typography sx={{fontWeight:700,fontSize:'15px',height:'1.125rem'}}>
								4. Nationality:
							</Typography>
							<input type="text" style={{width:'10.625rem',border:0,borderBottom:'1px solid #000000',outline:'none'}} />
						</Box>
					</Box>
				</Box>
			</Box>


		</Box>
	)
}