import { useEffect, useState } from 'react'
//Material Ui
import Stack from '@mui/material/Stack'
import Box from '@mui/material/Box'
import { TextField } from '@mui/material'
//Component
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import AudioPlayer from '@/Components/bookComponents/globals/AudioPlayer'

//Media
import track18 from '@/assets/modalMedia/A1/unit-9/audio/UNIT_9_track_18.mp3'
import img from '@/assets/modalMedia/A1/unit-9/page-3/modal-5/modal-5.webp'

import ModalContainer from '@/Components/ModalExercises/ModalContainer'

const formId = 'a1-u9-p3-e5'
const exerciseNum = 5
const exerciseTitle = '5.- Listening Activity: Weather and Seasons Tour'

export default function BasicModal({ exercise }) {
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
		/>
	)
}

export function Content() {
	const questions = {
		1: 'Start time:. am',
		2: 'Season when the tour starts: . ',
		3: 'Price of tickets: £.',
		4: 'Where to get a map: . center',
		5: 'Height of Blue Peak: . metres',
		6: 'Where the tour ends: . Village',
	}

	const [answers, setAnswers] = useState({
		1: '',
		2: '',
		3: '',
		4: '',
		5: '',
		6: '',
	})

	const changeAnswers = (questionNumber, value) => {
		setAnswers((prevAnswers) => ({
			...prevAnswers,
			[questionNumber]: value,
		}))
	}

	useEffect(() => {
		console.log(answers)
	}, [answers])

	return (
		<Stack
			direction='column'
			sx={{
				gap: '2rem',
				paddingTop: '2rem',
				paddingBottom: {
					xs: 0,
					sm: '4rem',
				},
				paddingX: '1rem',
				width: '90%',
				margin: 'auto',
				maxHeight: '65vh',
				overflowY: 'scroll',
				scrollbarWidth: 'thin',
			}}
		>
			<ParagraphModal>
				Listen carefully and complete the following questions, you can only
				include ONE word, a number or a date.
			</ParagraphModal>

			<Box
				sx={{
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
					gap: '1.5rem',
				}}
			>
				<Box
					component='img'
					sx={{
						width: '80%',
						height: '14.5rem',
						marginX: 'auto',

						bgcolor: '#D9D9D9',
					}}
					alt=''
					src={img}
				/>

				<AudioPlayer archive={track18} width='35.75rem' />
			</Box>

			<Stack
				sx={{
					marginTop: '0rem',
					gap: '0rem',
					width: '617px',
					mx: 'auto',
				}}
			>
				{Object.keys(questions).map((key) => (
					<ParagraphModal key={key}>
						<span style={{ fontWeight: 'bold' }}>{key}. </span>
						{questions[key].split('.')[0]}

						<TextField
							id={`standard-basic-${key}`}
							variant='standard'
							size='small'
							sx={{ margin: '0rem', width: '60px' }}
							onChange={(event) => changeAnswers(key, event.target.value)}
						/>

						{questions[key].split('.')[1]}
					</ParagraphModal>
				))}
			</Stack>
		</Stack>
	)
}
