import Box from '@mui/material/Box'
import Modal from '@mui/material/Modal'
import * as React from 'react'
import QuizIcon from '@mui/icons-material/Quiz'
import { MenuItem, ListItemIcon, ListItemText, Typography, Grid, TextField } from '@mui/material'
// import img1 from '../../../../../../../assets/modalImages/unit1_exercise2_1.png'
import ModalExercises from '@/Components/ModalExercises/ModalExercises'
import { useState } from 'react'


export default function BasicModal({ exercise }) {
	// ESTO ES UN EJEMPLO
	const [open, setOpen] = React.useState(false)
	const handleClose = () => setOpen(false)
	const handleClick = () => setOpen(true)
	return (
		<>
			<MenuItem onClick={handleClick}>
				<ListItemIcon>
					<QuizIcon fontSize='small' />
				</ListItemIcon>
				<ListItemText>{exercise.title}</ListItemText>
			</MenuItem>
			<Modal
				open={open}
				onClose={handleClose}
				aria-labelledby='modal-modal-title'
				aria-describedby='modal-modal-description'
			>
				<ModalExercises close={handleClose} Content={Content} exerciseTitle={'4.- Complete the sentences with the correct word in parenthesis. Then practice with a partner.'} />
			</Modal>
		</>
	)
}

export function Content() {

	const [answers, setAnswers] = useState({
		answer1: '',
		answer2: '',
		answer3: '',
		answer4: '',
		answer5: '',
		answer6: '',
		answer7: '',
		answer8: '',
		answer9: '',
		answer10: '',
	});

	const handleChange = (e) => {
		setAnswers({
			...answers,
			[e.target.name]: e.target.value,
		});
	};

	return (
		<Box sx={{ display: 'flex', flexDirection: 'column', gap: '2rem', paddingTop: '1rem', paddingBottom: '2rem', justifyContent: 'center', alignItems: 'center' }}>
			<Box
				sx={{
					justifyContent: 'center',
					alignItems: 'center',
					width: '100%',
					maxHeight: '80vh', // Altura máxima para el contenedor
					overflowY: 'auto',  // Scroll vertical en caso de desborde
				}}
			>
				<Box sx={{ padding: '20px' }}>
					<Grid container spacing={2}>
						{[
							{ id: 1, text: 'Can I try on ', placeholder: '(This / That)', text2: 'pair of jeans?', name: 'answer1' },
							{ id: 2, text: ' ', placeholder: '(This / That)', text2: ' scarf looks beautiful. How much does it cost?', name: 'answer2' },
							{ id: 3, text: 'Do you like ', placeholder: '(Our / We)', text2: ' friends are kind.', name: 'answer3' },
							{ id: 4, text: 'I would like to buy ', placeholder: '(This / That)', text2: ' shoes in the window.', name: 'answer4' },
							{ id: 5, text: ' ', placeholder: '(This / That)', text2: ' jacket is too expensive for me.', name: 'answer5' },
							{ id: 6, text: 'Are ', placeholder: '(This / That)', text2: ' socks on sale?', name: 'answer6' },
							{ id: 7, text: ' ', placeholder: '(This / That)', text2: ' dress is perfect for the party.', name: 'answer7' },
							{ id: 8, text: 'Can you show me ', text2: '(this / those) hat in another color?', name: 'answer8' },
							{ id: 9, text: 'I prefer ', placeholder: '(This / That)', text2: ' gloves to keep warm in winter.', name: 'answer9' },
							{ id: 10, text: ' ', placeholder: '(This / That)', text2: 'tie matches your suit perfectly.', name: 'answer10' },
						].map(({ id, text, text2, placeholder, name }) => (
							<Grid
								item
								sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, alignItems: { xs: 'flex-start', sm: 'center' }, width: '100%', }}
								xs={12}
								key={id}
							>
								<Box sx={{ display: 'flex' }}>
									<Typography sx={{ fontWeight: 'bold', marginRight: '0.5rem' }}>{id}.</Typography>
									<Typography component="span">{text}</Typography>
								</Box>
								<TextField
									variant="standard"
									size="small"
									name={name}
									value={answers[name]}
									onChange={handleChange}
									sx={{
										marginLeft: { xs: 0, sm: 1 },
										marginRight: { xs: 0, sm: 1 },
										marginBottom: { xs: '1rem', sm: 0 },
										width: '200px',
									}}
								/>
									<Typography sx={{ fontWeight: 'bold'}}>{placeholder}</Typography>
									<Typography  >{text2}</Typography>
							</Grid>
						))}
					</Grid>
				</Box>
			</Box>
		</Box>
	);
};