import { useState } from 'react'
import { useMediaQuery } from '@mui/material'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import Box from '@mui/material/Box'
import { Stack } from '@mui/material'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'

const formId = 'a1-u7-p4-e7'
const exerciseNum = 7
const exerciseTitle = '7. - Grammar plus'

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
		1: ['', '', ''],
		2: ['', '', ''],
		3: ['', '', '', ''],
		4: ['', ''],
	})
	const isSmallScreen = useMediaQuery((theme) => theme.breakpoints.down('sm'))

	const handleChange = (e, questionIndex, answerIndex) => {
		const value = e.target.value
		setAnswers((prevAnswers) => {
			const newAnswers = [...prevAnswers[questionIndex]]
			newAnswers[answerIndex] = value
			return {
				...prevAnswers,
				[questionIndex]: newAnswers,
			}
		})
	}

	return (
		<Box>
			<FormPostToDB
				formId={formId}
				objectAnswers={answers}
				exerciseNum={exerciseNum}
			>
				<Stack spacing={4}>
					<ParagraphModal>
						Complete the conversations with the correct words in parentheses.
						Then practice with a partner.
					</ParagraphModal>
					<ol>
						{[
							{
								id: 1,
								text: (
									<>
										A: Are these{' '}
										<input
											style={{
												border: '0',
												borderBottom: '1px solid black',
												outline: 'none',
												fontSize: isSmallScreen ? '12px' : '12px',
												width: isSmallScreen ? '2rem' : '3rem',
												textAlign: 'center',
												minWidth: isSmallScreen ? '2rem' : '3rem',
											}}
											type='text'
											value={answers[1][0] || ''}
											onChange={(e) => handleChange(e, 1, 0)}
										/>{' '}
										<strong>(your / yours)</strong> sunglasses, Marcus? <br />
										B: No, they’re not
										<input
											style={{
												border: '0',
												borderBottom: '1px solid black',
												outline: 'none',
												fontSize: isSmallScreen ? '12px' : '12px',
												width: isSmallScreen ? '2rem' : '3rem',
												textAlign: 'center',
												minWidth: isSmallScreen ? '2rem' : '3rem',
											}}
											type='text'
											value={answers[1][1] || ''}
											onChange={(e) => handleChange(e, 1, 1)}
										/>{' '}
										<strong>(my / mine)</strong>. <br />
										Maybe they belong to Ethan.
										<input
											style={{
												border: '0',
												borderBottom: '1px solid black',
												outline: 'none',
												fontSize: isSmallScreen ? '12px' : '12px',
												width: isSmallScreen ? '2rem' : '3rem',
												textAlign: 'center',
												minWidth: isSmallScreen ? '2rem' : '3rem',
											}}
											type='text'
											value={answers[1][2] || ''}
											onChange={(e) => handleChange(e, 1, 2)}
										/>{' '}
										<strong> (His / Your)</strong> sunglasses are always
										designer brand. <br />
										<br />
									</>
								),
							},
							{
								id: 2,
								text: (
									<>
										A:{' '}
										<input
											style={{
												border: '0',
												borderBottom: '1px solid black',
												outline: 'none',
												fontSize: isSmallScreen ? '12px' : '12px',
												width: isSmallScreen ? '2rem' : '3rem',
												textAlign: 'center',
												minWidth: isSmallScreen ? '2rem' : '3rem',
											}}
											type='text'
											value={answers[2][0] || ''}
											onChange={(e) => handleChange(e, 2, 0)}
										/>{' '}
										<strong>(Whose / Yours)</strong> jacket is this on the
										chair? Is it Ben’s and Jerry’s? <br />
										B: No, it’s not{' '}
										<input
											style={{
												border: '0',
												borderBottom: '1px solid black',
												outline: 'none',
												fontSize: isSmallScreen ? '12px' : '12px',
												width: isSmallScreen ? '2rem' : '3rem',
												textAlign: 'center',
												minWidth: isSmallScreen ? '2rem' : '3rem',
											}}
											type='text'
											value={answers[2][1] || ''}
											onChange={(e) => handleChange(e, 2, 1)}
										/>{' '}
										<strong> (their / theirs)</strong>.
										<input
											style={{
												border: '0',
												borderBottom: '1px solid black',
												outline: 'none',
												fontSize: isSmallScreen ? '12px' : '12px',
												width: isSmallScreen ? '2rem' : '3rem',
												textAlign: 'center',
												minWidth: isSmallScreen ? '2rem' : '3rem',
											}}
											type='text'
											value={answers[2][2] || ''}
											onChange={(e) => handleChange(e, 2, 2)}
										/>{' '}
										<strong> (Their / Theirs)</strong> are usually much larger
										and have a sports team logo on them. <br />
										<br />
									</>
								),
							},
							{
								id: 3,
								text: (
									<>
										A: This isn’t{' '}
										<input
											style={{
												border: '0',
												borderBottom: '1px solid black',
												outline: 'none',
												fontSize: isSmallScreen ? '12px' : '12px',
												width: isSmallScreen ? '2rem' : '3rem',
												textAlign: 'center',
												minWidth: isSmallScreen ? '2rem' : '3rem',
											}}
											type='text'
											value={answers[3][0] || ''}
											onChange={(e) => handleChange(e, 3, 0)}
										/>{' '}
										<strong> (my / mine)</strong> scarf. Is it
										<input
											style={{
												border: '0',
												borderBottom: '1px solid black',
												outline: 'none',
												fontSize: isSmallScreen ? '12px' : '12px',
												width: isSmallScreen ? '2rem' : '3rem',
												textAlign: 'center',
												minWidth: isSmallScreen ? '2rem' : '3rem',
											}}
											type='text'
											value={answers[3][1] || ''}
											onChange={(e) => handleChange(e, 3, 1)}
										/>{' '}
										<strong> (your / yours)</strong>? <br />
										B: No, it’s not{' '}
										<input
											style={{
												border: '0',
												borderBottom: '1px solid black',
												outline: 'none',
												fontSize: isSmallScreen ? '12px' : '12px',
												width: isSmallScreen ? '2rem' : '3rem',
												textAlign: 'center',
												minWidth: isSmallScreen ? '2rem' : '3rem',
											}}
											type='text'
											value={answers[3][2] || ''}
											onChange={(e) => handleChange(e, 3, 2)}
										/>{' '}
										<strong> (my / mine)</strong>. Ask Olivia. Maybe it’s
										<input
											style={{
												border: '0',
												borderBottom: '1px solid black',
												outline: 'none',
												fontSize: isSmallScreen ? '12px' : '12px',
												width: isSmallScreen ? '2rem' : '3rem',
												textAlign: 'center',
												minWidth: isSmallScreen ? '2rem' : '3rem',
											}}
											type='text'
											value={answers[3][3] || ''}
											onChange={(e) => handleChange(e, 3, 3)}
										/>{' '}
										<strong> (her/ hers)</strong>.
										<br />
									</>
								),
							},
							{
								id: 4,
								text: (
									<>
										A: Hey! These aren’t{' '}
										<input
											style={{
												border: '0',
												borderBottom: '1px solid black',
												outline: 'none',
												fontSize: isSmallScreen ? '12px' : '12px',
												width: isSmallScreen ? '2rem' : '3rem',
												textAlign: 'center',
												minWidth: isSmallScreen ? '2rem' : '3rem',
											}}
											type='text'
											value={answers[4][0] || ''}
											onChange={(e) => handleChange(e, 4, 0)}
										/>{' '}
										<strong>(our / ours)</strong> boots!
										<br />
										B: You’re right.
										<input
											style={{
												border: '0',
												borderBottom: '1px solid black',
												outline: 'none',
												fontSize: isSmallScreen ? '12px' : '12px',
												width: isSmallScreen ? '2rem' : '3rem',
												textAlign: 'center',
												minWidth: isSmallScreen ? '2rem' : '3rem',
											}}
											type='text'
											value={answers[4][1] || ''}
											onChange={(e) => handleChange(e, 4, 1)}
										/>{' '}
										<strong>(Our / Ours)</strong> are next to the coat rack.{' '}
									</>
								),
							},
						].map((item) => (
							<li key={item.id} style={{ marginBottom: '1.5rem'}}>
								<ParagraphModal
									sx={{
										margin: 0,
										textAlign: 'left',
										fontSize: isSmallScreen ? '12px' : '14px',
										
										
										
									}}
								>
									{item.text}
								</ParagraphModal>
							</li>
						))}
					</ol>
				</Stack>
			</FormPostToDB>
		</Box>
	)
}
