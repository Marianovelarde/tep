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
		1: [''], 
		2: ['', ''], 
		3: [''], 
		4: ['', '', ''], 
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
					<ol>
						{[
							{
								id: 1,
								text: (
									<>
										A: Where is{' '}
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
										<strong>(your / yours)</strong> book? <br />
										B: I think it’s on the table.
										<br />
									</>
								),
							},
							{
								id: 2,
								text: (
									<>
										A: Do you have{' '}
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
										<strong>(his / him)</strong> pen? <br />
										B: No, I have{' '}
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
										<strong>(my / mine)</strong> instead.
										<br />
									</>
								),
							},
							{
								id: 3,
								text: (
									<>
										A: Is that{' '}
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
										<strong>(her / hers)</strong> scarf?
										<br />
									</>
								),
							},
							{
								id: 4,
								text: (
									<>
										A: Is this{' '}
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
										<strong>(my / mine)</strong> laptop? I think it’s in the living room.
										<br />
										B: It’s not{' '}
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
										<strong>(your / yours)</strong> either. It’s probably{' '}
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
											value={answers[4][2] || ''}
											onChange={(e) => handleChange(e, 4, 2)}
										/>{' '}
										<strong>(her / hers)</strong> laptop.
										<br />
									</>
								),
							},
						].map((item) => (
							<li key={item.id} style={{ marginBottom: '1.5rem' }}>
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
