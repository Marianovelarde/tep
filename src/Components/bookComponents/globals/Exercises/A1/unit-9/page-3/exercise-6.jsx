import { useEffect, useState } from 'react'

//Material Ui
import MenuItem from '@mui/material/MenuItem'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'
import Modal from '@mui/material/Modal'
import Stack from '@mui/material/Stack'
import Box from '@mui/material/Box'
import Grid from '@mui/material/Grid'

//Material Icon
import QuizIcon from '@mui/icons-material/Quiz'

//Component
import ModalExercises from '@/Components/ModalExercises/ModalExercises'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import AudioPlayer from '@/Components/bookComponents/globals/AudioPlayer'

//Media
import track19 from '@/assets/modalMedia/A1/unit-9/audio/Unit_9_Track_19.mp3'
import img1 from '@/assets/modalMedia/A1/unit-9/page-3/image1.png'
import img2 from '@/assets/modalMedia/A1/unit-9/page-3/image2.png'
import img3 from '@/assets/modalMedia/A1/unit-9/page-3/image3.png'
import img4 from '@/assets/modalMedia/A1/unit-9/page-3/image4.png'

export default function BasicModal({ exercise }) {
	const [open, setOpen] = useState(false)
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
				<ModalExercises
					close={handleClose}
					Content={Content}
					exerciseTitle={'6.- SPEAK UP!'}
				/>
			</Modal>
		</>
	)
}

export function Content() {
	const questions = {
		1: 'What can you see in the picture?',
		2: 'Did you go somewhere like this?  ',
		3: `What do you like to do when it's [sunny/snowy]? `,
		4: 'Do you like [the beach/the city/camping]? Why? ',
		5: 'What do you wear when you go to a place like this?',
	}

	const [answers] = useState({
		1: '',
		2: '',
		3: '',
		4: '',
		5: '',
	})

	const itemData = [
		{
			img: img1,
			title: 'img',
		},
		{
			img: img2,
			title: 'img',
		},
		{
			img: img3,
			title: 'img',
		},
		{
			img: img4,
			title: 'img',
		},
	]

	// const changeAnswers = (questionNumber, value) => {
	// 	setAnswers((prevAnswers) => ({
	// 		...prevAnswers,
	// 		[questionNumber]: value,
	// 	}))
	// }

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
				{`You' ll be using digital flashcards to talk about your past holiday
				experiences, practicing your English-speaking skills with your
				classmates. Get in pairs and answer the following questions!`}
			</ParagraphModal>

			<Box
				sx={{
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
					gap: '1.5rem',
				}}
			>
				<AudioPlayer archive={track19} width='35.75rem' />
			</Box>

			<Grid container gap={2}>
				{itemData.map((item, index) => (
					<Grid item key={index}>
						<Box
							component='img'
							sx={{
								width: '344px',
								height: '188px',
								marginX: 'auto',
							}}
							alt='image'
							src={item.img}
						/>
					</Grid>
				))}
			</Grid>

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

						{questions[key].split('.')[1]}
					</ParagraphModal>
				))}
			</Stack>
		</Stack>
	)
}
