/* eslint-disable react/no-unescaped-entities */
import { useState } from 'react';
import { Stack, TextField, useMediaQuery } from '@mui/material';
import ModalContainer from '@/Components/ModalExercises/ModalContainer';
import { ModalStyle } from '../../../ModalStyle';
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB';
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal';
import useInput from '../../../useInput';

const formId = 'a1-u5-p2-e4.1';
const exerciseNum = '4.1';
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
		1:  ', a museum in the city center. ',		
		2:  ', several schools in my area.',
		3:  ', a big shopping mall near the river.',
		4:  ', many cafes on Main Street.',
		5:  ', a beautiful park next to the library.',

	};

	const answersList = {
		1: '',
		2: '',
		3: '',
		4: '',
		5: '',
	};

	const [answers, changeAnswers] = useInput({ answersList });
	const isSmallScreen = useMediaQuery((theme) => theme.breakpoints.down('sm'));

	return (
		<>
			<Stack>
				<ParagraphModal>
				Use 'There is/are' to Talk About Your City:
				</ParagraphModal>
				<FormPostToDB
					formId={formId}
					objectAnswers={answers}
					exerciseNum={exerciseNum}
				>
					<Stack
						sx={{ marginTop: '1rem', gap: isSmallScreen ? '0.5rem' : '2rem' }}
					>
						{Object.keys(questions).map((key) => {
							const question = questions[key];
							const parts = question.split(',');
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
										{/* Índice  */}
										<span style={ModalStyle.textBold}>
											{key}.&nbsp;
										</span>
										<TextField
											id={`standard-basic-${key}`}
											variant='standard'
											size='small'
											sx={{
												marginX: '0.5rem',
												width: isSmallScreen ? '60px' : '80px',
												'& .MuiInputBase-input': {
													padding: '2px 4px',
													fontSize: '0.75rem',
												},
											}}
											onChange={(event) =>
												changeAnswers(key, event.target.value)
											}
										/>										
										<span >
											{parts[1]}
										</span>
										
									</ParagraphModal>

								</Stack>
							);
						})}
					</Stack>
				</FormPostToDB>
			</Stack>
		</>
	);
};
