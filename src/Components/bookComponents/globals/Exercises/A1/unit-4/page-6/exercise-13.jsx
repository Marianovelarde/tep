import { useState } from 'react'
import { useMediaQuery } from '@mui/material'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import { ModalStyle } from '../../../ModalStyle'
import Box from '@mui/material/Box'
import { Stack, Typography } from '@mui/material'

const formId = 'a1-u4-p6-e13'
const exerciseNum = 13
const exerciseTitle = '13.- Complete with the corresponding adjective'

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
	})
	const isSmallScreen = useMediaQuery((theme) => theme.breakpoints.down('sm'))

	const handleChange = (e, index) => {
		const value = e.target.value
		setAnswers((prevAnswers) => ({
			...prevAnswers,
			[index]: value,
		}))
	}

	return (
		<Box
			sx={{
				paddingLeft: isSmallScreen ? '1rem' : '2rem',
				paddingTop: '1rem',
				paddingBottom: '2rem',
			}}
		>
			<FormPostToDB
				sx={{ overflow: 'hidden' }}
				formId={formId}
				objectAnswers={answers}
				exerciseNum={exerciseNum}
			>
				<ParagraphModal>
					<span
						style={{
							...ModalStyle.textBold,
							marginLeft: isSmallScreen ? '0.5rem' : '1rem',
							marginTop: '0',
							fontSize: isSmallScreen ? '12px' : '14px',
						}}
					>
						kind, tall, young, cheerful, polite
					</span>
				</ParagraphModal>

				<Stack
					sx={{ gap: '1rem', overflow: isSmallScreen ? 'auto' : 'hidden' }}
				>
					<ol
						style={{
							paddingLeft: isSmallScreen ? '0' : '1.5rem',
							margin: 0,
							marginTop: '1rem',
							display: 'flex',
							flexDirection: isSmallScreen ? 'column' : 'row',
						}}
					>
						{[
							{
								id: 1,
								text: 'My sister is very',
								rest: '; she always helps me with my homework.',
							},
							{
								id: 2,
								text: 'The',
								rest: ' man offered his seat on the bus to an elderly lady.',
							},
							{
								id: 3,
								text: 'Our teacher is very',
								rest: '; her classes are always fun.',
							},
							{
								id: 4,
								text: 'My best friend is',
								rest: '; he is taller than me.',
							},
							{
								id: 5,
								text: 'The',
								rest: ' girl in my class is only 5 years old.',
							},
						].map((item) => (
							<li
								key={item.id}
								style={{
									display: 'flex',
									flexDirection: 'row',
									alignItems: 'center',
									gap: '0.25rem',
									marginBottom: '1rem',
									marginTop: '1rem',
								}}
							>
								<Typography
									sx={{
										fontWeight: 600,
										fontSize: isSmallScreen ? '11px' : '16px',
									}}
								>
									{item.id}.
								</Typography>
								<Typography
									sx={{
										fontWeight: 400,
										fontSize: isSmallScreen ? '11px' : '14px',
										whiteSpace: 'nowrap',
									}}
								>
									{item.text}
								</Typography>
								<input
									style={{
										border: '0',
										borderBottom: '1px solid black',
										outline: 'none',
										fontSize: isSmallScreen ? '12px' : '12px',
										width: isSmallScreen ? '0.5rem' : '8rem',
										textAlign: 'center',
										minWidth: isSmallScreen ? '2.5rem' : '5rem',
									}}
									type='text'
									value={answers[item.id]}
									onChange={(e) => handleChange(e, item.id)}
								/>

								<div
									style={{
										overflow: isSmallScreen ? 'auto' : 'hidden',
										whiteSpace: isSmallScreen ? 'wrap' : 'nowrap',
										marginLeft: isSmallScreen ? '1rem' : '0.10rem',
										

										fontWeight: 400,
										fontSize: isSmallScreen ? '11px' : '14px',
									}}
								>
									{item.rest}
								</div>
							</li>
						))}
					</ol>
				</Stack>
			</FormPostToDB>
		</Box>
	)
}
