import Box from '@mui/material/Box'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import * as React from 'react'
import { TextField, Typography, useMediaQuery} from '@mui/material'
import audio from '../../../../../../../assets/modalMedia/A1/unit-1/exercise10/track.mp3'
import AudioPlayer from '@/Components/bookComponents/globals/AudioPlayer'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import ModalStyle from '../../../ModalStyle'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'
import useInput from '../../../useInput'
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
	const questions = {
		1: "Nacionality:..",
		2: "Nacionality:..",
		3: "Nacionality:..",
		4: "Nacionality:..",
	}
	const answerList={
		1:'',
		2:'',
		3:'',
		4:''
	}
	const [answer, setAnswer] = useInput({answerList})
	
	const isMobile = useMediaQuery((theme) => theme.breakpoints.down('sm'))
	
	return (
		<Box sx={{ display: 'flex', flexDirection: 'column', gap: '2rem'}}>
			<Typography sx={{ fontSize: '16px', fontWeight: 400, width: '100%' }}>
				Listen to audio clips of people introducing themselves. Write down their nationalities.
			</Typography>
			<FormPostToDB 
			sx={{paddingx:'unset'}}
			formId={formId}
			objectAnswers={answer}
			exerciseNum={exerciseNum}
			isScrollYNeeded={true}>
				
			<Box sx={{display:'flex',flexDirection:'column',gap:'5rem'}}>
					<AudioPlayer archive={audio} />
				<Box sx={{display:'flex',gap:'8rem'}}>
					<Box sx={{display:'flex',flexDirection:'row',flexWrap:'wrap',gap:'3rem',width:'100%'}}>
					{Object.keys(questions).map((key) => (
						<Box key={key} sx={{display:'flex',flexDirection:'row',flexWrap:'wrap',marginBottom:isMobile? '0.2rem' :'1rem'}}>
							<ParagraphModal key={key}>
							<span style={ModalStyle.textBold}>{key}. </span>
							{questions[key].split('.')[0]}

							<TextField
								id={`standard-basic-${key}`}
								variant='standard'
								size='small'
								sx={{ margin: '0 .5rem' }}
								onChange={(event) => setAnswer(key, event.target.value)}
							/>
						</ParagraphModal>
							</Box>
					))}
						</Box>
				</Box>
			</Box>
			</FormPostToDB>
		</Box>
	)
}