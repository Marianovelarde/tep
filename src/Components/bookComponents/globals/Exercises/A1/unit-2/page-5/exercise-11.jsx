import * as React from 'react'
import { Box, Typography, Stack, TextField, useMediaQuery } from '@mui/material'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import track from '../../../../../../../assets/modalMedia/A1/unit-2/exercise-9/track.mp3'
import img1 from '../../../../../../../assets/modalMedia/A1/unit-2/exercise-9/1.png'
import img2 from '../../../../../../../assets/modalMedia/A1/unit-2/exercise-9/2.png'
import img3 from '../../../../../../../assets/modalMedia/A1/unit-2/exercise-9/3.png'
import img4 from '../../../../../../../assets/modalMedia/A1/unit-2/exercise-9/4.png'
import img5 from '../../../../../../../assets/modalMedia/A1/unit-2/exercise-9/5.png'
import img6 from '../../../../../../../assets/modalMedia/A1/unit-2/exercise-9/6.png'
import img7 from '../../../../../../../assets/modalMedia/A1/unit-2/exercise-9/7.png'
import img8 from '../../../../../../../assets/modalMedia/A1/unit-2/exercise-9/8.png'
import img9 from '../../../../../../../assets/modalMedia/A1/unit-2/exercise-9/9.png'
import img10 from '../../../../../../../assets/modalMedia/A1/unit-2/exercise-9/10.png'
import img11 from '../../../../../../../assets/modalMedia/A1/unit-2/exercise-9/11.png'
import img12 from '../../../../../../../assets/modalMedia/A1/unit-2/exercise-9/12.png'
import useInput from '../../../useInput'
import AudioPlayer from '@/Components/bookComponents/globals/AudioPlayer'

const formId = 'a1-u2-p5-e11'
const exerciseNum = 11
const exerciseTitle = '11.- Listening Exercise: Numbers and Objects'

export default function BasicModal({ exercise }) {
	const [open, setOpen] = React.useState(false)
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
	const questions = [
		{
			image: img1,
		},
		{
			image: img2,
		},
		{
			image: img3,
		},
		{
			image: img4,
		},
		{
			image: img5,
		},
		{
			image: img6,
		},
		{
			image: img7,
		},
		{
			image: img8,
		},
		{
			image: img9,
		},
		{
			image: img10,
		},
		{
			image: img11,
		},
		{
			image: img12,
		},
	]

	const answersList = {
		1: '',
		2: '',
		3: '',
		4: '',
		5: '',
		6: '',
		7: '',
		8: '',
		9: '',
		10: '',
		11: '',
		12: '',
	}

	const [answer, changeAnswer] = useInput({ answersList })

	const isMobile = useMediaQuery((theme) => theme.breakpoints.down('sm'))

	return (
		<>
			<Typography
				fontSize={{ xs: '0.8rem', sm: '1rem', md: '16px' }}
				fontWeight={400}
				align='flex-start'
				marginX={'1.5rem'}
				marginY={'0.7rem'}
			>
				Listen to a list of items in a store, write down the number of each item
				mentioned.
			</Typography>
			<FormPostToDB
				formId={formId}
				exerciseNum={exerciseNum}
				objectAnswers={answer}
				isScrollYNeeded={true}
			>
				<Box sx={{ maxHeight: '50vh' }}>
					<AudioPlayer archive={track} width='100%' controlList='nodownload' />

					<Box
						sx={{
							display: 'grid',
							gridTemplateColumns: isMobile
								? 'repeat(2, 1fr)'
								: 'repeat(4, 1fr)',
							gap: '2rem',
							padding: '2rem',
							maxWidth: '100%',
							justifyContent: 'center',
							alignItems: 'center',
							margin: '0 auto',
						}}
					>
						{questions.map((question, key) => (
							<Stack key={key + 1} direction='column'>
								<img width='xs:100%' height='xs:100%' src={question.image} />
								<TextField
									fullWidth
									id={`standard-basic-${key + 1}`}
									variant='standard'
									size='small'
									sx={{ margin: '0.5rem' }}
									onChange={(event) =>
										changeAnswer(key + 1, event.target.value)
									}
								/>
							</Stack>
						))}
					</Box>
				</Box>
			</FormPostToDB>
		</>
	)
}
