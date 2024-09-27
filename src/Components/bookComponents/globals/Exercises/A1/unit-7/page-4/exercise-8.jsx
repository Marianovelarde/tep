import img from '@/assets/modalMedia/A1/unit-7/page-4/exercise-8/modal-8.webp'
import audio from '@/assets/modalMedia/A1/unit-7/audio/Unit-7-modal-8.mp3'
import {
	Stack,
	Box,
	TextField,
	Typography,
	Grid,
	useMediaQuery,
} from '@mui/material'
import { useState } from 'react'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'
import AudioPlayer from '@/Components/bookComponents/globals/AudioPlayer' // Import your AudioPlayer component

const formId = 'a1-u7-p4-e8'
const exerciseNum = 8
const exerciseTitle = '8. - Listening'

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
	const [answers, setAnswers] = useState({
		1: '',
		2: '',
		3: '',
		4: '',
		5: '',
		6: '',
	})

	const isSmallScreen = useMediaQuery((theme) => theme.breakpoints.down('sm'))

	return (
		<Stack direction='column'>
			<ParagraphModal>
				You will hear a short description of six people and what they are
				wearing. Each person is described for approximately 15 to 20 seconds. As
				you listen, write down the number you hear next to the correct person’s
				name.
			</ParagraphModal>
			<Box>
				<Grid container spacing={2} sx={{ justifyContent: 'center' }}>
					{/* Stack image and audio player based on screen size */}
					<Grid item xs={8} md={6} container justifyContent='center'>
						<Box
							component='img'
							src={img}
							alt='exercise-8'
							sx={{
								width: '100%',
								height: isSmallScreen ? '185px' : 'auto',
								maxWidth: '18.75rem',
							}}
						/>
					</Grid>
					<Grid
						item
						xs={12}
						md={6}
						container
						justifyContent='center'
						alignItems='center'
					>
						<AudioPlayer
							archive={audio}
							width={isSmallScreen ? '60%' : '100%'}
						/>
					</Grid>
				</Grid>

				<Grid container spacing={2} sx={{ marginTop: '2rem' }}>
					<Grid item xs={6}>
						{[1, 2, 3].map((key) => (
							<Stack
								key={key}
								direction='column'
								justifyContent={'center'}
								alignItems={'center'}
								sx={{ marginBottom: isSmallScreen ? '0.5rem' : '1.3rem' }}
							>
								<Typography>{`${key}:`}</Typography>
								<TextField
									variant='standard'
									value={answers[key]}
									onChange={(e) =>
										setAnswers((prev) => ({ ...prev, [key]: e.target.value }))
									}
									sx={{
										width: '100%',
										maxWidth: isSmallScreen ? '100px' : '150px',
									}}
								/>
							</Stack>
						))}
					</Grid>
					<Grid item xs={6}>
						{[4, 5, 6].map((key) => (
							<Stack
								key={key}
								direction='column'
								justifyContent={'center'}
								alignItems={'center'}
								sx={{ marginBottom: isSmallScreen ? '0.5rem' : '1.3rem' }}
							>
								<Typography>{`${key}:`}</Typography>
								<TextField
									variant='standard'
									value={answers[key]}
									onChange={(e) =>
										setAnswers((prev) => ({ ...prev, [key]: e.target.value }))
									}
									sx={{ maxWidth: isSmallScreen ? '100px' : '150px' }}
								/>
							</Stack>
						))}
					</Grid>
				</Grid>

				<FormPostToDB
					formId={formId}
					objectAnswers={answers}
					exerciseNum={exerciseNum}
				></FormPostToDB>
			</Box>
		</Stack>
	)
}
