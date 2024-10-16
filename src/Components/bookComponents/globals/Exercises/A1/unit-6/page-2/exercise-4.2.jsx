import { useState } from 'react';
import { Stack, TextField, useMediaQuery } from '@mui/material';
import ModalContainer from '@/Components/ModalExercises/ModalContainer';
import { ModalStyle } from '../../../ModalStyle';
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB';
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal';
import useInput from '../../../useInput';

const formId = 'a1-u6-p2-e4.2';
const exerciseNum = '4.2';
const exerciseTitle = '4.- Practice Exercises';

export default function BasicModal({ exercise }) {
	const [open, setOpen] = useState(false);
	const handleClose = () => setOpen(false);
	const handleClick = () => setOpen(true);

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
	);
}

const Content = () => {
	const questions = {
		1: {
			text: 'A shop assistant.(not work). in an office.',
			image: 'p2-work.png',
		},
		2: { text: 'A driver.(not teach). at school.', image: 'p2-driver.png' },
	};

	const answersList = {
		1: '',
		2: '',
	};

	const [answers, changeAnswers] = useInput({ answersList });
	const isSmallScreen = useMediaQuery((theme) => theme.breakpoints.down('sm'));

	return (
		<>
			<Stack>
				<ParagraphModal>
					Write sentences in the present simple about different jobs:
				</ParagraphModal>
				<FormPostToDB
					formId={formId}
					objectAnswers={answers}
					exerciseNum={exerciseNum}
				>
					<Stack sx={{ marginTop: '1rem', gap: '1rem' }}>
						{Object.keys(questions).map((key) => {
							const question = questions[key];
							return (
								<Stack
									key={key}
									direction='row'
									alignItems='center'
									justifyContent='flex-start'
									spacing={1}
								>
									{/* Pregunta */}
									<ParagraphModal sx={{ flexGrow: 1 }}>
										<span style={ModalStyle.textBold}>{key}. </span>
										{question.text.split('.')[0]}
										<TextField
											id={`standard-basic-${key}`}
											variant='standard'
											size='small'
											sx={{
												marginX: '0.5rem',
												width: isSmallScreen ? '60px' : '70px',
												'& .MuiInputBase-input': {
													padding: '2px 4px',
													fontSize: '0.75rem',
												},
											}}
											onChange={(event) =>
												changeAnswers(key, event.target.value)
											}
										/>
										<span style={ModalStyle.textBold}>
											{question.text.split('.')[1]}
										</span>
										{question.text.split('.')[2]}
									</ParagraphModal>

									{/* Imagen */}
									<img
										src={`/modals/unit-6/${question.image}`}
										alt={`Image for question ${key}`}
										style={{
											width: isSmallScreen ? '80px' : '6rem',
											height: 'auto',
											marginLeft: '1rem', // Añadir margen a la izquierda para separar la imagen del texto
										}}
									/>
								</Stack>
							);
						})}
					</Stack>
				</FormPostToDB>
			</Stack>
		</>
	);
};
