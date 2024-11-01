import Box from '@mui/material/Box'
import * as React from 'react'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import { Typography, useMediaQuery } from '@mui/material'
import { useState } from 'react'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'

const formId = 'a1-u1-p4-e11'
const exerciseNum = 11
const exerciseTitle = '11.- People you know'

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
	const questions = [
		{
			textBefore: '',
			textAfter: 'name is John',
			options: ['He', 'His'],
		},
		{
			textBefore: 'This is Mary and',
			textAfter: ' dog',
			options: ['her', 'she'],
		},
		{
			textBefore: 'we are friends',
			textAfter: 'are kind',
			options: ['Our', 'We'],
		},
		{
			textBefore: 'i have a book',
			textAfter: 'book is new',
			options: ['My', 'I'],
		},
		{
			textBefore: '',
			textAfter: 'are in the same class',
			options: ['They', 'their'],
		},
		{
			textBefore: 'Tom is a student',
			textAfter: 'school is big',
			options: ['His', 'He'],
		},
		{
			textBefore: 'She has a cat',
			textAfter: 'cat is small',
			options: ['Her', 'She'],
		},
		{
			textBefore: 'These are my parents',
			textAfter: 'are very nice',
			options: ['They', 'Their'],
		},
		{
			textBefore: 'is this',
			textAfter: 'pen?',
			options: ['your', 'you'],
		},
		{
			textBefore: '',
			textAfter: 'is my best friend',
			options: ['He', 'His'],
		},
	]

	const [answers, setAnswers] = useState({})

	const isMobile = useMediaQuery((theme) => theme.breakpoints.down('sm'))
	const handleSelect = (index, option) => {
		setAnswers({ ...answers, [index]: option })
	}

	return (
		<Box
			sx={{
				display: 'flex',
				flexDirection: 'column',
				justifyContent: 'center',
				alignItems: 'flex-start',
				height: 'auto',
				gap: '2rem',
				padding: '2rem',
				maxHeight: '50vh'
			}}
		>
			<Typography
				fontSize={isMobile ? '12px' : '16px'}
				fontWeight={500}
				align="flex-start"
			>
				Choose the correct personal pronoun or possessive adjective to fill in the blanks
			</Typography>
			<FormPostToDB
				formId={formId}
				exerciseNum={exerciseNum}
				objectAnswers={answers}
				isScrollYNeeded={true}>
				<Box
					sx={{
						display: 'flex',
						flexDirection: 'column',
						gap: '1.5rem',
						width: '100%',
					}}
				>
					{questions.map((question, index) => (
						<Box
							key={index + 1}
							sx={{
								display: 'flex',
								flexDirection: 'row',
								alignItems: 'center',
								gap: '0.5rem',
								width: '100%',
								flexWrap: 'wrap',
							}}
						>
							<Typography variant="body1" sx={{ mr: 1 }}>
								{`${index + 1}.`}
							</Typography>
							<Typography variant="body1" component="span" sx={isMobile ? { fontSize: '14px' } : { fontSize: '16px' }}>
								{question.textBefore}
							</Typography>
							<Box
								sx={{
									display: 'inline-flex',
									alignItems: 'center',
									gap: '0.5rem',
									border: '1px solid',
									borderColor: 'grey.300',
									borderRadius: '4px',
									padding: '2px',
								}}
							>
								{question.options.map((option, optionIndex) => (
									<React.Fragment key={option}>
										<Box
											onClick={() => handleSelect(index + 1, option)}
											sx={{
												padding: '2px 8px',
												cursor: 'pointer',
												textAlign: 'center',
												color: answers[index + 1] === option ? 'primary.main' : 'text.primary',
												fontWeight: answers[index + 1] === option ? 'bold' : 'normal',
												fontSize: '0.9rem',
												borderRadius: '2px',
												backgroundColor: answers[index + 1] === option ? 'action.selected' : 'transparent',
											}}
										>
											{option}
										</Box>
										{optionIndex === 0 && (
											<Typography variant="body2" sx={{ color: 'text.secondary' }}>
												/
											</Typography>
										)}
									</React.Fragment>
								))}
							</Box>
							<Typography variant="body1" component="span" sx={isMobile ? { fontSize: '14px' } : { fontSize: '16px' }}>
								{question.textAfter}
							</Typography>
						</Box>
					))}
				</Box>
			</FormPostToDB>
		</Box>
	);
}
