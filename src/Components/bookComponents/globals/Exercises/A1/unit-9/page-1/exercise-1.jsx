import { useState } from 'react'

//Material Ui
import Box from '@mui/material/Box'
import MenuItem from '@mui/material/MenuItem'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'
import Modal from '@mui/material/Modal'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Grid from '@mui/material/Grid'

//Material Icon
import QuizIcon from '@mui/icons-material/Quiz'

//Component
import ModalExercises from '@/Components/ModalExercises/ModalExercises'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'

//Img
import img1 from '@/assets/modalMedia/A1/unit-9/page-1/modal_1.png'

export default function BasicModal({ exercise }) {
	const [open, setOpen] = useState(false)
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
				<ModalExercises
					close={handleClose}
					Content={Content}
					exerciseTitle={'1.- SPEAK UP!'}
				/>
			</Modal>
		</>
	)
}

export function Content() {
	// const [answer, setAnswer] = useState()

	// const changeAnswer = (item) => {
	// 	setAnswer((prevAnswer) => ({
	// 		...prevAnswer,
	// 		[item]: !prevAnswer[item],
	// 	}))
	// }

	return (
		<Box
			sx={{
				display: 'flex',
				flexDirection: 'column',
				paddingLeft: '2rem',
				gap: '2rem',
				paddingTop: '1rem',
				paddingBottom: '2rem',
			}}
		>
			<ParagraphModal>
				Get in pairs and identify as many means of transportation as possible!{' '}
			</ParagraphModal>

			<Stack
				direction='column'
				rowGap={12}
				sx={{
					alignSelf: 'center',
				}}
			>
				<Box
					component='img'
					sx={{
						width: '616.89px',
						height: '338.72px',
						marginX: 'auto',
					}}
					alt='image'
					src={img1}
				/>
				<Grid container>
					<Grid item xs={12} md={6}>
						<Stack p={0} m={0} spacing={0} flexDirection={'row'}>
							<ParagraphModal margin='0'>.</ParagraphModal>
							<ParagraphModal margin='0'>
								What is the means of transportation that you use the most?
							</ParagraphModal>
						</Stack>
					</Grid>
					<Grid
						item
						xs={12}
						md={6}
						display={'flex'}
						justifyContent={'flex-end'}
					>
						<TextField
							variant='standard'
							size='small'
							sx={{ margin: '0 .5rem', width: '80%' }}
						/>
					</Grid>
				</Grid>
				<Grid container>
					<Grid item xs={12} md={6}>
						<Stack p={0} m={0} spacing={0} flexDirection={'row'}>
							<ParagraphModal margin='0'>.</ParagraphModal>
							<ParagraphModal margin='0'>How do you get home?</ParagraphModal>
						</Stack>
					</Grid>
					<Grid
						item
						xs={12}
						md={6}
						display={'flex'}
						justifyContent={'flex-end'}
					>
						<TextField
							variant='standard'
							size='small'
							sx={{ margin: '0 .5rem', width: '80%' }}
						/>
					</Grid>
				</Grid>
			</Stack>
		</Box>
	)
}
