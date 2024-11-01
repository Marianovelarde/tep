import Box from '@mui/material/Box'
import * as React from 'react'
import { Typography } from '@mui/material'
import { useState } from 'react'
import ejercicio1 from '@/assets/modalMedia/A1/unit-10/exercise1-unit-10.png'
import AudioPlayer from '@/Components/bookComponents/globals/AudioPlayer'
import audio from '@/assets/modalMedia/A1/unit-10/Unit_10_Traack_20.mp3'

import ModalContainer from '@/Components/ModalExercises/ModalContainer'

const formId = 'a1-u10-p2-e1'
const exerciseNum = 1
const exerciseTitle = '2.- Conversation'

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
      />
	)
}

export function Content() {
	const [answer, setAnswer] = useState([])

	const changeAnswer = (index, ans) => {
		const arrayAnswers = [...answer]
		arrayAnswers[index] = ans
		setAnswer(arrayAnswers)
	}

	return (
		<Box
			sx={{
				display: 'flex',
				flexDirection: 'column',
				gap: '2rem',
				paddingTop: '1rem',
				paddingBottom: '2rem',
				alignItems: 'center',
				maxWidth: {xs: 'unset', md:'90vw'}, // Ajusta el ancho máximo al 90% del viewport
				maxHeight: '60vh', // Ajusta la altura máxima al 80% del viewport
				overflowY: 'auto', // Permite el scroll si el contenido es mayor al tamaño del modal
			}}
		>
			<Box
				sx={{ justifyContent: 'center', alignItems: 'center', width: '65%' }}
			>
				<Box sx={{ display: 'flex', justifyContent: 'center' }}>
					<Box
						sx={{ width: {xs: '100%', sm:'85%'}, marginBottom: '0.5rem' }}
						component='img'
						src={ejercicio1}
						alt='Woman and man with ladder and curtains in the background'
					/>
				</Box>
				<AudioPlayer archive={audio} />
			</Box>
			<Typography
				sx={{
					fontSize: '13px',
					fontWeight: 'bold',
				}}
			>
				My new apartament
			</Typography>
			<Box
				sx={{
					width: '65%',
					textAlign: 'left',
					display: 'flex',
					justifyContent: 'center',
					flexDirection: 'column',
					gap: '1rem',
				}}
			>
				<Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
					<span style={{ color: 'orange' }}>
						<b>Alice:</b>
					</span>{' '}
					Hey, John! I'm redecorating my apartment. Do you want to come over and
					help me choose where to put my new sofa and coffee table?
				</Typography>
				<Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
					<span style={{ color: 'blue' }}>
						<b>John:</b>
					</span>{' '}
					Sure, Alice! I think the sofa would look great under the window in
					your living room. And maybe put the coffee table in front of it?
				</Typography>
				<Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
					<span style={{ color: 'orange' }}>
						<b>Alice:</b>
					</span>{' '}
					Good idea! I also bought a new bed for my bedroom. Can you help me
					decide where to put it?
				</Typography>
				<Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
					<span style={{ color: 'blue' }}>
						<b>John:</b>
					</span>{' '}
					How about next to the wardrobe? That way, you'll have space to walk
					around.
				</Typography>
				<Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
					<span style={{ color: 'orange' }}>
						<b>Alice:</b>
					</span>{' '}
					Perfect! Thanks for your help, John.
				</Typography>
			</Box>
		</Box>
	)
}
