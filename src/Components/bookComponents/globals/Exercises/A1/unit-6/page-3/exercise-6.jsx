import { useState } from 'react';
import chef from '/modals/unit-6/chef.png';
import ModalContainer from '@/Components/ModalExercises/ModalContainer';
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal';
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB';
import { Stack, Box, TextField, useMediaQuery } from '@mui/material';
import useInput from '../../../useInput';

const formId = 'a1-u6-p3-e6';
const exerciseNum = 6;
const exerciseTitle = '7.- Writing Exercise: Simple Job Description';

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
	const answersList = { studentAnswer: '' };
	const [answers, changeAnswers] = useInput({ answersList });

	const isSmallScreen = useMediaQuery((theme) => theme.breakpoints.down('sm'));

	return (
		<Stack>
			<ParagraphModal>Write a description of a chef’s job</ParagraphModal>
			<Box
				sx={{
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
					justifyContent: 'center',
					marginTop: isSmallScreen ? '0.5rem' : '1.3rem',
				}}
			>
				<img
					src={chef}
					alt='chef'
					style={{ height: isSmallScreen ? '8rem' : '12rem', width: isSmallScreen ? '80%' : '60%' }}
				/>
			</Box>

			<FormPostToDB formId={formId} objectAnswers={answers} exerciseNum={exerciseNum}>
			
				<Stack sx={{ width: '90%', margin: '0 auto', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
					<TextField
						multiline
						rows={4}
						variant='outlined'
						sx={{ 
							marginTop: '1rem', 
							width: isSmallScreen ? '100%' : '80%', 
						}}
						value={answers.studentAnswer} 
						onChange={(event) => changeAnswers('studentAnswer', event.target.value)} 
					/>
				</Stack>
			</FormPostToDB>
		</Stack>
	);
};
