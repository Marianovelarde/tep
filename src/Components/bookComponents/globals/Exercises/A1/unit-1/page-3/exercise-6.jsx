import Box from '@mui/material/Box'
import * as React from 'react'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import { Typography, useMediaQuery } from '@mui/material'
import img1 from '@/assets/modalMedia/A1/unit-1/exercise6/1.png'
import img2 from '@/assets/modalMedia/A1/unit-1/exercise6/2.png'
import img3 from '@/assets/modalMedia/A1/unit-1/exercise6/3.png'
import img4 from '@/assets/modalMedia/A1/unit-1/exercise6/4.png'
import img5 from '@/assets/modalMedia/A1/unit-1/exercise6/5.png'
import img6 from '@/assets/modalMedia/A1/unit-1/exercise6/6.png'
import img7 from '@/assets/modalMedia/A1/unit-1/exercise6/7.png'
import img8 from '@/assets/modalMedia/A1/unit-1/exercise6/8.png'
import img9 from '@/assets/modalMedia/A1/unit-1/exercise6/9.png'
import img10 from '@/assets/modalMedia/A1/unit-1/exercise6/10.png'
import { useState } from 'react'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'

const formId = 'a1-u1-p3-e6'
const exerciseNum = 6
const exerciseTitle = '6.- Nationalities and countries'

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
			sx={{ overflow: 'hidden' }}
		/>
	)
}

export function Content() {
	const countries = [
		{
			image: img1,
			text: 'Japan',
			options: ['Japanese', 'Chinese'],
		},
		{
			image: img2,
			text: 'Brazil',
			options: ['Brazilian', 'Argentinean'],
		},
		{
			image: img3,
			text: 'Canada',
			options: ['Canadian', 'American'],
		},
		{
			image: img4,
			text: 'France',
			options: ['French', 'Spanish'],
		},
		{
			image: img5,
			text: 'India',
			options: ['indian', 'indonesian'],
		},
		{
			image: img6,
			text: 'Egypt',
			options: ['Egyptian', 'Ethiopian'],
		},
		{
			image: img7,
			text: 'Australia',
			options: ['Australian', 'Austrian'],
		},
		{
			image: img8,
			text: 'Russia',
			options: ['Russian', 'Romanian'],
		},
		{
			image: img9,
			text: 'Italy',
			options: ['Italian', 'Irish'],
		},
		{
			image: img10,
			text: 'Kenya',
			options: ['Kenyan', 'Korean'],
		},
	]

	const [answers, setAnswers] = useState({})

	const isMobile = useMediaQuery((theme) => theme.breakpoints.down('sm'))
	const handleSelect = (index, option) => {
		setAnswers({ ...answers, [index]: option })
	}

	return (
		<FormPostToDB
			formId={formId}
			exerciseNum={exerciseNum}
			objectAnswers={answers}
			isScrollYNeeded={true}
		>
			<Box
				sx={{
					display: 'flex',
					flexDirection: 'column',
					justifyContent: 'center',
					alignItems: 'center',
					height: 'auto',
					gap: '2rem',
				}}
			>
				<Typography
					fontSize={isMobile ? '12px' : '16px'}
					fontWeight={500}
					align='flex-start'
				>
					Vocabulary Exercise: underline the correct adjective according to the
					country given.
				</Typography>

				<Box
					sx={{
						display: 'flex',
						flexDirection: 'column',
						gap: '1.5rem',
					}}
				>
					{countries.map((country, index) => (
						<Box
							key={index + 1}
							sx={{
								display: 'flex',
								flexDirection: 'row',
								alignItems: 'center',
								justifyContent: 'space-between',
								gap: '1rem',
								width: '100%',
								maxWidth: '500px',
								flexWrap: 'wrap',
							}}
						>
							<Box sx={{ flexShrink: 0 }}>
								<img
									width={isMobile ? '50%' : '90px'}
									height='auto'
									src={country.image}
									alt={country.text}
								/>
							</Box>

							<Box sx={{ flexGrow: 1 }}>
								<Typography gutterBottom variant='subtitle1'>
									{`${index + 1}. ${country.text}`}
								</Typography>
							</Box>

							<Box
								sx={{
									display: 'flex',
									alignItems: 'center',
									gap: '0.5rem',
									fontSize: '14px',
								}}
							>
								{country.options.map((option, optionIndex) => (
									<Box
										key={option}
										onClick={() => handleSelect(index + 1, option)}
										sx={{
											padding: '10px',
											cursor: 'pointer',
											textAlign: 'center',
											color: answers[index + 1] === option ? 'blue' : 'inherit',
											fontWeight: answers[index + 1] === option ? 'bold' : 'normal',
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
						</Box>
					))}
				</Box>
			</Box>
		</FormPostToDB>
	)
}
