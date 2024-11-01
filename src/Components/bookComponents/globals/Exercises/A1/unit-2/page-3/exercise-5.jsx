import {
	Box,
	Typography,
	useMediaQuery
} from '@mui/material';
import img1 from '../../../../../../../assets/modalMedia/A1/unit-2/exercise-5/1.png';
import img2 from '../../../../../../../assets/modalMedia/A1/unit-2/exercise-5/2.png';
import img3 from '../../../../../../../assets/modalMedia/A1/unit-2/exercise-5/3.png';
import img4 from '../../../../../../../assets/modalMedia/A1/unit-2/exercise-5/4.png';
import img5 from '../../../../../../../assets/modalMedia/A1/unit-2/exercise-5/5.png';
import img6 from '../../../../../../../assets/modalMedia/A1/unit-2/exercise-5/6.png';
import ModalContainer from '@/Components/ModalExercises/ModalContainer';
import { useState } from 'react';
import React from 'react';
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB';

const formId = 'a1-u2-p3-e5';
const exerciseNum = '5';
const exerciseTitle = '5.- Choose the correct possessive adjective:';

export default function BasicModal({ exercise }) {
	const [open, setOpen] = React.useState(false);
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

export function Content() {
	const questions = [
		{
			image: img1,
			textBefore: 'This is',
			textAfter: 'jacket',
			options: ['my', 'your'],
		},
		{
			image: img2,
			textBefore: '',
			textAfter: 'cat is small',
			options: ['Their', 'Our'],
		},
		{
			image: img3,
			textBefore: '',
			textAfter: 'ball is red',
			options: ['His', 'Her'],
		},
		{
			image: img4,
			textBefore: '',
			textAfter: 'book is new',
			options: ['Your', 'Their'],
		},
		{
			image: img5,
			textBefore: '',
			textAfter: 'teacher is good',
			options: ['My', 'Our'],
		},
		{
			image: img6,
			textBefore: '',
			textAfter: 'shoes are blue',
			options: ['Her', 'Their'],
		},
	];

	const [answers, setAnswers] = useState({});
	const isMobile = useMediaQuery((theme) => theme.breakpoints.down('sm'));

	const handleSelect = (index, option) => {
		setAnswers({ ...answers, [index]: option });
	};

	return (
		<FormPostToDB
			formId={formId}
			exerciseNum={exerciseNum}
			objectAnswers={answers}
			isScrollYNeeded={true}
		>
			<Box sx={{ maxHeight: '50vh' }}>
				<>
					<Box
						sx={{
							display: 'grid',
							gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr 1fr',
							flexWrap: 'wrap',
							justifyItems: 'center',
							gap: '1.5rem',
						}}
					>
						{questions.map((question, index) => (
							<Box key={index + 1}>
								<Box sx={{ flexShrink: 0, marginRight: '1rem' }}>
									<img
										width={'100%'}
										height='auto'
										src={question.image}
										alt={question.textBefore || question.textAfter}
									/>
								</Box>

								<Box sx={{ display: 'flex', flexDirection: 'row', gap: '0.5rem' }}>

									<Typography gutterBottom variant='subtitle1'>
										{`${index + 1}. `}
									</Typography>

									{question.textBefore ? (
										<>
											<Typography variant='subtitle1'>
												{question.textBefore}
											</Typography>
											<Box
												sx={{
													display: 'flex',
													alignItems: 'center',
													gap: '0.5rem',
													fontSize: '14px',
													flexWrap: 'wrap',
												}}
											>
												{question.options.map((option, optionIndex) => (
													<Box
														key={option}
														onClick={() => handleSelect(index + 1, option)}
														sx={{
															cursor: 'pointer',
															textAlign: 'center',
															color: answers[index + 1] === option ? 'blue' : 'inherit',
															fontWeight: answers[index + 1] === option ? 'bold' : 'normal',
															fontFamily: 'inherit',
															fontSize: '0.9rem',
															'&:hover': {
																color: 'blue',
															},
														}}
													>
														{option}
														{optionIndex === 0 && ' / '}
													</Box>
												))}
											</Box>
											{question.textAfter && (
												<Typography variant='subtitle1'>
													{question.textAfter}
												</Typography>
											)}
										</>
									) : (
										<>
											<Box
												sx={{
													display: 'flex',
													alignItems: 'center',
													gap: '0.5rem',
													fontSize: '14px',
													flexWrap: 'wrap',
												}}
											>
												{question.options.map((option, optionIndex) => (
													<Box
														key={option}
														onClick={() => handleSelect(index + 1, option)}
														sx={{
															cursor: 'pointer',
															textAlign: 'center',
															color: answers[index + 1] === option ? 'blue' : 'inherit',
															fontWeight: answers[index + 1] === option ? 'bold' : 'normal',
															fontFamily: 'inherit',
															fontSize: '0.9rem',
															'&:hover': {
																color: 'blue',
															},
														}}
													>
														{option}
														{optionIndex === 0 && ' / '}
													</Box>
												))}
											</Box>

											{question.textAfter && (
												<Typography variant='subtitle1'>
													{question.textAfter}
												</Typography>
											)}
										</>
									)}
								</Box>
							</Box>
						))}
					</Box>
				</>
			</Box>
		</FormPostToDB>
	);
}
