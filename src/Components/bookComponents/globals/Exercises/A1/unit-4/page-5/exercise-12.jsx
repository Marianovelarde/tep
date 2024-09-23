/* eslint-disable react/no-unescaped-entities */
import { useState } from 'react'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'
import { Colors } from '@/utils/Colors'
import { ModalStyle } from '../../../ModalStyle'
import modalImg1 from '@/assets/modalMedia/A1/unit-4/page-5/exercise-12/image-1.webp'
import modalImg2 from '@/assets/modalMedia/A1/unit-4/page-5/exercise-12/image-2.webp'
import modalImg3 from '@/assets/modalMedia/A1/unit-4/page-5/exercise-12/image-3.webp'
import { Stack, Button } from '@mui/material'

const formId = 'a1-u4-p5-e12'
const exerciseNum = 12
const exerciseTitle = '12.- Reading Activity: family descriptions'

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
		<Stack direction='column' sx={ModalStyle.stackContainerScroll}>
			<ParagraphModal>
				Now choose the correct answer, True or False, based on the descriptions
			</ParagraphModal>

			<Stack direction='row' sx={{ alignItems: 'center', margin: '1rem 0' }}>
				<img
					src={modalImg1}
					alt='modalImg1'
					style={{
						width: '198px',
						height: '140px',
						marginRight: '1rem', 
					}}
				/>
				<ParagraphModal>
					My mother’s sister, Aunt Emma, is the most cheerful person in our
					family. She always wears colorful dresses and has a warm smile for
					everyone she meets. She has two children, a boy and a girl, and they
					live in a big yellow house with a lovely garden out front. Aunt Emma
					loves gardening and often spends her weekends planting flowers and
					vegetables.
				</ParagraphModal>
			</Stack>

			<Stack direction='row' sx={{ alignItems: 'center', margin: '1rem 0' }}>
				<img
					src={modalImg2}
					alt='modalImg2'
					style={{
						width: '198px',
						height: '140px',
						marginRight: '1rem', 
					}}
				/>
				<ParagraphModal>
					Uncle Alex is quite the adventurer and has stories from all around the
					world. He has a small white dog named Snowy that he rescued during one
					of his travels. Every morning, without fail, he takes Snowy for a long
					walk in the park by the river. Uncle Alex is also a great cook and
					often brings delicious homemade pastries when he visits us.
				</ParagraphModal>
			</Stack>

			<Stack direction='row' sx={{ alignItems: 'center', margin: '1rem 0' }}>
				<img
					src={modalImg3}
					alt='modalImg3'
					style={{
						width: '198px',
						height: '140px',
						marginRight: '1rem', 
					}}
				/>
				<ParagraphModal>
					My brother has a daughter named Lily. She is very happy and full of
					energy. Lily is four years old. She loves to learn new things. She
					goes to a kindergarten near our house every day. Lily really likes
					painting. She often comes home with paint on her hands from her art.
				</ParagraphModal>
			</Stack>

			<FormPostToDB
				formId={formId}
				objectAnswers={answer}
				exerciseNum={exerciseNum}
			>
				<Stack
					sx={{
						marginTop: '2rem',
						gap: '1.5rem',
					}}
				>
					{Object.keys(questions).map((key) => (
						<Stack
							key={key}
							direction='row'
							sx={{
								justifyContent: 'space-between',
								alignItems: 'center',
							}}
						>
							<ParagraphModal>
								<span style={ModalStyle.textBold}>{key}.</span> {questions[key]}
							</ParagraphModal>
							<Stack
								direction='row'
								sx={{
									height: '2rem',
									gap: '1rem',
								}}
							>
								<Button
									variant='contained'
									onClick={() => changeAnswer(key, true)}
									sx={{
										backgroundColor: answer[key]
											? Colors.bookA2Square.blue
											: Colors.options.true,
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
		</Stack>
	)
}
