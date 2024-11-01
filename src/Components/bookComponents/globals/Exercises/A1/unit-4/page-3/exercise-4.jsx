/* eslint-disable react/no-unescaped-entities */
import Box from '@mui/material/Box'
import { useState } from 'react'
import img1 from '@/assets/modalMedia/A1/unit-4/page-3/img1.webp'
import img2 from '@/assets/modalMedia/A1/unit-4/page-3/img2.webp'
import img3 from '@/assets/modalMedia/A1/unit-4/page-3/img3.webp'
//Falta el audio correspondiente desde assets
import AudioPlayer from '@/Components/bookComponents/globals/AudioPlayer'
import audioModal from '@/assets/modalMedia/A1/unit-4/audios/A1_Unit_4_Modal_2.mp3'
import { ModalStyle } from '../../../ModalStyle'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import { Stack, Typography } from '@mui/material'

const formId = 'a1-u4-p3-e4'
const exerciseNum = 4
const exerciseTitle = '4.- Pronunciation exercise: sentence stress'

export default function BasicModal({ exercise }) {
	const [open, setOpen] = useState(false)
	const handleClose = () => setOpen(false)
	const handleClick = () => setOpen(true)
	return (
		<>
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
		</>
	)
}

export function Content() {
	return (
		<Stack>
			<Box sx={ModalStyle.stackContainerScroll}>
				<Typography
					sx={{ fontSize: '15px', fontWeight: 400, padding: '.8rem' }}
				>
					Listen and repeat sentences, focusing on stressing the key words(e.g.,
					'I cook dinner, every night').
				</Typography>
				<Box display={'flex'} justifyContent={'center'} paddingY={'2rem'}>
					<Box>
						{/* First Block */}
						<Box>
							<Box
								sx={{
									display: 'flex',
									justifyContent: 'space-between',
									alignItems: 'end',
								}}
							>
								<Typography
									sx={{
										fontWeight: 600,
										fontSize: '15px',
										height: '1.125rem',
										padding: '.5rem',
									}}
								>
									1. 'We always go to the park on Sundays':
								</Typography>
							</Box>
							<img
								style={{ width: '100%', height: '10rem', align: 'center' }}
								src={img1}
								alt='exercise 4'
							/>
							<audio
								controls
								style={{ width: '100%', height: '3.25rem' }}
								src=''
							></audio>
						</Box>

						{/* Second Block */}
						<Box>
							<Box
								sx={{
									display: 'flex',
									justifyContent: 'space-between',
									alignItems: 'end',
								}}
							>
								<Typography
									sx={{
										fontWeight: 600,
										fontSize: '15px',
										height: '1.125rem',
										padding: '.5rem',
									}}
								>
									2. 'She reads a book before bedtime every night'
								</Typography>
							</Box>
							<img
								style={{ width: '100%', height: '10rem', align: 'center' }}
								src={img2}
								alt='exercise 4'
							/>
							<audio
								controls
								style={{ width: '100%', height: '3.25rem' }}
								src=''
							></audio>
						</Box>

						<Box>
							<Box
								sx={{
									display: 'flex',
									justifyContent: 'space-between',
									alignItems: 'end',
								}}
							>
								<Typography
									sx={{
										fontWeight: 600,
										fontSize: '15px',
										height: '1.125rem',
										padding: '.5rem',
									}}
								>
									3. 'He buys fresh fruit from the market each morning'
								</Typography>
							</Box>
							<img
								style={{ width: '100%', height: '10rem', align: 'center' }}
								src={img3}
								alt='exercise 4'
							/>
							<audio
								controls
								style={{ width: '100%', height: '3.25rem' }}
								src=''
							></audio>
						</Box>
					</Box>
				</Box>
			</Box>
		</Stack>
	)
}
