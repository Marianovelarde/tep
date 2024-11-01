import {useState } from 'react'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'

const formId = 'a1-u9-p3-e4.2'
const exerciseNum = '4.2'
const exerciseTitle = '4.2.- Use the vocabulary words to complete the sentences'
 
export default function BasicModal({ exercise }) {
	const [open, setOpen] = useState(false)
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
	/>
	)
}

export function Content() {
	const questions = {
		1: "The forecast predicts a.  but .  day, so you might not need a jacket, but don't forget your sunglasses! ",
		2: 'Last night was.   ; we could hear the.     howling outside as we sat cozy  by the fire. ',
		3: 'During the hike, the weather turned.  , with a  .     breeze that hinted at a coming.               . ',
		4: "It's unusual for July to be this   .      , with .      skies that look more like  November.",
		5: 'The   .    morning was a relief after the.       heatwave, but it made the roads.    and tricky to navigate.',
	}

	//Hacemos un objecto con arrays para cada respuesta multiple
	const [answers, setAnswers] = useState({
		1: ['', ''], 
		2: ['', ''],
		3: ['', '', ''],
		4: ['', ''],
		5: ['', '', '']
	});
	
	//las guarda en cada array sin sobreescribir la resp anterior
	const changeAnswers = (questionNumber, value, index) => {
		setAnswers(prevAnswers => ({
			...prevAnswers,
			[questionNumber]: prevAnswers[questionNumber].map((ans, i) =>
				i === index ? value : ans
			)
		}));
	};
	
	// pasamos los array a un solo objecto para que el backend lo procese bien, uniendo cada resp con una coma
	const prepareAnswersForBackend = () => {
		const transformedAnswers = Object.fromEntries(
			Object.entries(answers).map(([question, ansArray]) => [
				question,
				ansArray.join(',') 
			])
		);
		return transformedAnswers;
	};

	return (
		<FormPostToDB
		formId={formId}
		objectAnswers={prepareAnswersForBackend()}
		exerciseNum={exerciseNum}
		isScrollYNeeded={true}>
			
			<ParagraphModal>
				Each sentence may include more than one blank; fill each blank with a
				different weather word from the list below
			</ParagraphModal>

			<ParagraphModal>
				<span style={{ fontWeight: 'bold' }}>Vocabulary Words: </span>
				Sunny, Cloudy, Windy, Rainy, Snowy, Stormy, Foggy, Hot, Cold, Mild
			</ParagraphModal>

			<Stack
				sx={{
					marginTop: '2rem',
					gap: '1rem',
				}}
			>
				{Object.keys(questions).map((key) => (
					<ParagraphModal key={key}>
						<span style={{ fontWeight: 'bold' }}>{key}. </span>
						{questions[key].split('.')[0]}

						<TextField
							id={`standard-basic-${key}`}
							variant='standard'
							size='small'
							sx={{ margin: '0 .5rem' }}
							onChange={(event) => changeAnswers(key, event.target.value,0)}
						/>

						<span>{questions[key].split('.')[1]}</span>
						<TextField
							id={`standard-basic2-${key}`}
							variant='standard'
							size='small'
							sx={{ margin: '0 .5rem' }}
							onChange={(event) => changeAnswers(key, event.target.value,1)}
						/>

						<span>{questions[key].split('.')[2]}</span>
						{questions[key].split('.').length > 4 ? (
							<TextField
								id={`standard-basic2-${key}`}
								variant='standard'
								size='small'
								sx={{ margin: '0 .5rem' }}
								onChange={(event) => changeAnswers(key, event.target.value,2)}
							/>
						) : (
							'.'
						)}

						{questions[key].split('.')[3]}
					</ParagraphModal>
				))}
			</Stack>
		</FormPostToDB>
	)
}
