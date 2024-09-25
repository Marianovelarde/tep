import { useState } from 'react'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
//import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import ModalExercises from '@/Components/ModalExercises/ModalExercises'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'
import { Colors } from '@/utils/Colors'
import { ModalStyle } from '../../../ModalStyle'
import modalImg1 from '@/assets/modalMedia/A1/unit-4/page-5/exercise-12/image-1.webp'
import modalImg2 from '@/assets/modalMedia/A1/unit-4/page-5/exercise-12/image-2.webp'
import modalImg3 from '@/assets/modalMedia/A1/unit-4/page-5/exercise-12/image-3.webp'
import {
	Stack,
	Button,
	Grid,
	Typography,
	MenuItem,
	ListItemIcon,
	ListItemText,
	Modal,
} from '@mui/material'
import QuizIcon from '@mui/icons-material/Quiz'

const formId = 'a1-u4-p5-e12'
const exerciseNum = 12
const exerciseTitle = '12.- Reading Activity: family descriptions'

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
				sx={{ overflow: 'hidden', maxWidth: '90vw', margin: 'auto' }}
				open={open}
				onClose={handleClose}
				aria-labelledby='modal-modal-title'
				aria-describedby='modal-modal-description'
			>
				<ModalExercises
					close={handleClose}
					Content={Content}
					exerciseTitle={exerciseTitle}
				/>
			</Modal>
		</>
	)
}

export function Content() {
	const questions = {
		1: 'Aunt Emma has a big yellow house with a garden',
		2: 'Aunt Emma doesn’t like gardening.',
		3: 'Uncle Alex has a cat named Snowy.',
		4: 'Uncle Alex likes to cook and makes pastries.',
		5: 'Lily is my brother’s daughter; she is my niece.',
		6: 'Lily enjoys painting and learning.',
	}
	const [answer, setAnswer] = useState({
		1: null,
		2: null,
		3: null,
		4: null,
		5: null,
		6: null,
	})

	const changeAnswer = (questionNumber, value) => {
		setAnswer((prevAnswers) => ({
			...prevAnswers,
			[questionNumber]: value,
		}))
	}

	return (
		<>
			<Typography
				sx={{ textAlign: 'center', marginTop: '0.5rem', fontWeight: 'normal' }}
			>
				Now choose the correct answer, True or False, based on the descriptions.
			</Typography>

			<Grid container sx={{ height: '68vh' }}>
				<Grid item xs={5} sx={{ overflowY: 'auto' }}>
					<Stack direction='column' sx={{ ...ModalStyle.stackContainerScroll }}>
						<Stack
							direction='column'
							sx={{ alignItems: 'center', margin: '0.3rem 0' }}
						>
							<img
								src={modalImg1}
								alt='modalImg1'
								style={{
									width: '150px',
									height: '100px',
									marginBottom: '0.3rem',
									display: 'flex',
									alignItems: 'center',
									justifyContent: 'center',
								}}
							/>
							<Typography
								variant='body2'
								sx={{ fontSize: '0.85rem', textAlign: 'center' }}
							>
								My mother’s sister, Aunt Emma, is the most cheerful person in
								our family. She always wears colorful dresses and has a warm
								smile for everyone she meets. She has two children, a boy and a
								girl, and they live in a big yellow house with a lovely garden
								out front. Aunt Emma loves gardening and often spends her
								weekends planting flowers and vegetables.
							</Typography>
						</Stack>

						<Stack
							direction='column'
							sx={{ alignItems: 'center', margin: '0.3rem 0' }}
						>
							<img
								src={modalImg2}
								alt='modalImg2'
								style={{
									width: '150px',
									height: '120px',
									marginBottom: '0.3rem',
									display: 'flex',
									alignItems: 'center',
									justifyContent: 'center',
								}}
							/>
							<Typography
								variant='body2'
								sx={{ fontSize: '0.85rem', textAlign: 'center' }}
							>
								Uncle Alex is quite the adventurer and has stories from all
								around the world. He has a small white dog named Snowy that he
								rescued during one of his travels. Every morning, without fail,
								he takes Snowy for a long walk in the park by the river. Uncle
								Alex is also a great cook and often brings delicious homemade
								pastries when he visits us.
							</Typography>
						</Stack>

						<Stack
							direction='column'
							sx={{ alignItems: 'center', margin: '0.3rem 0' }}
						>
							<img
								src={modalImg3}
								alt='modalImg3'
								style={{
									width: '150px',
									height: '100px',
									marginBottom: '0.3rem',
									display: 'flex',
									alignItems: 'center',
									justifyContent: 'center',
								}}
							/>
							<Typography
								variant='body2'
								sx={{ fontSize: '0.85rem', textAlign: 'center' }}
							>
								My brother has a daughter named Lily. She is very happy and full
								of energy. Lily is four years old. She loves to learn new
								things. She goes to a kindergarten near our house every day.
								Lily really likes painting. She often comes home with paint on
								her hands from her art.
							</Typography>
						</Stack>
					</Stack>
				</Grid>

				<Grid item xs={7} sx={{ overflowY: 'auto', padding: '1rem' }}>
					<FormPostToDB
						formId={formId}
						objectAnswers={answer}
						exerciseNum={exerciseNum}
					>
						<Stack sx={{ marginTop: '0', gap: '2rem', width: '100%' }}>
							{Object.keys(questions).map((key) => (
								<Stack
									key={key}
									direction='column'
									sx={{ alignItems: 'flex-start' }}
								>
									<ParagraphModal style={{ fontSize: '0.35rem' }}>
										<span style={ModalStyle.textBold}>{key}.</span>{' '}
										{questions[key]}
									</ParagraphModal>
									<Stack
										direction={{ xs: 'row', md: 'row' }}
										sx={{
											height: '1.8rem',
											gap: '1rem',
											width: '100%',
											justifyContent: 'center',
										}}
									>
										<Button
											variant='contained'
											onClick={() => changeAnswer(key, true)}
											sx={{
												backgroundColor: answer[key]
													? Colors.bookA2Square.blue
													: Colors.options.true,
												padding: '0.2rem 0.4rem',
												fontSize: '0.7rem',
											}}
										>
											<ParagraphModal bold={true} white={answer[key] && true}>
												True
											</ParagraphModal>
										</Button>
										<Button
											variant='contained'
											onClick={() => changeAnswer(key, false)}
											sx={{
												backgroundColor:
													answer[key] === false
														? Colors.bookA2Square.blue
														: Colors.options.false,
												padding: '0.2rem 0.4rem',
												fontSize: '0.7rem',
											}}
										>
											<ParagraphModal
												bold={true}
												white={answer[key] === false && true}
											>
												False
											</ParagraphModal>
										</Button>
									</Stack>
								</Stack>
							))}
						</Stack>
					</FormPostToDB>
				</Grid>
			</Grid>
		</>
	)
}
