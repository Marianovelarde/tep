import { useState } from 'react'

//Material Ui
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Grid from '@mui/material/Grid' //Component

import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'

//Img
import img1 from '@/assets/modalMedia/A1/unit-9/page-1/modal_1.png'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'

const formId = 'a1-u9-p1-e1'
const exerciseNum = 1
const exerciseTitle = '1.- Speak up!'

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
							<ParagraphModal margin='0' >•</ParagraphModal>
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
							<ParagraphModal margin='0'>• </ParagraphModal>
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
