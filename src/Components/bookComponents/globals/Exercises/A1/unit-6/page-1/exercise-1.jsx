import { useState } from 'react'
import { Stack, Box, Typography } from '@mui/material'
import AudioPlayer from '@/Components/bookComponents/globals/AudioPlayer'
import jobs from '/modals/unit-6/jobs.png'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'

const formId = 'a1-u6-p1-e1'
const exerciseNum = 1
const exerciseTitle = '1.- Vocabulary exercise: Job titles'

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

const Content = () => {
	return (
		<Stack
			spacing={3}
			sx={{
				padding: { xs: '10px 10px', md: '0px 60px 30px 60px' },
				maxHeight: 'calc(100vh - 300px)',
				overflowY: 'auto',
				boxSizing: 'border-box',
			}}
		>
			<ParagraphModal>
				Listen and practice the pronunciation of the following job titles:
			</ParagraphModal>

			<AudioPlayer />

			<Stack
				direction={{ xs: 'column', md: 'row' }}
				spacing={4}
				sx={{ alignItems: 'center', padding: '20px 0', boxSizing: 'border-box' }}
			>
				<Stack
					component="ol"
					spacing={2}
					sx={{
						typography: { xs: 'body2', md: 'body1' },
						'& li': {
							listStyleType: 'decimal',
							fontWeight: 'bold',
							padding: '2px 0',
						},
					}}
				>
					{items.map((item, index) => (
						<Typography component="li" key={index} sx={{ fontSize: { xs: '12px', md: '14px' } }}>
							{item}
						</Typography>
					))}
				</Stack>

				<Box
					sx={{
						backgroundColor: '#d9e8ff',
						padding: '12px',
						borderRadius: '8px',
						width: { xs: '100%', md: '440px' },
						height: { xs: '250px', md: '270px' },
						maxWidth: { xs: '400px', md: 'none' },
						display: 'flex',
						justifyContent: 'center',
						alignItems: 'center',
					}}
				>
					<img src={jobs} alt='' style={{ width: '100%', height: '100%' }} />
				</Box>
			</Stack>
		</Stack>
	)
}

const items = [
	'Teacher',
	'Nurse',
	'Engineer',
	'Chef',
	'Doctor',
	'Artist',
	'Mechanic',
	'Journalist',
	'Accountant',
	'Architect',
]
