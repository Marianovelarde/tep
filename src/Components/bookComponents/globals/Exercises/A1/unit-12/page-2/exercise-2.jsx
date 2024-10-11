/* eslint-disable react/no-unescaped-entities */
import Box from '@mui/material/Box'
import * as React from 'react'
import { Typography } from '@mui/material'
import { Stack } from '@mui/material'
import img from '@/assets/modalMedia/A1/unit-12/exercise1-unit-12.png'
import { useState } from 'react'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'
import { useMediaQuery } from '@mui/material'

const formId = 'a1-u12-p2-e2'
const exerciseNum = 2
const exerciseTitle = '2.- Listening'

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
	const isSmallScreen = useMediaQuery((theme) => theme.breakpoints.down('sm'))

	const [answers, setAnswers] = useState({
		1: '',
		2: '',
		3: '',
		4: '',
		5: '',
		6: '',
		7: '',
		8: '',
		9: '',
		10: '',
	})

	const handleChange = (e, index) => {
		const value = e.target.value
		setAnswers((prevAnswers) => ({
			...prevAnswers,
			[index]: value,
		}))
	}

	return (
		<>
			<Box
				sx={{
					maxHeight: isSmallScreen ? '75vh' : 'auto',
					overflowY: 'auto',
				}}
			>
				<Stack>
					<Typography
						sx={{
							fontSize: '1rem',
							fontWeight: 400,
							lineHeight: '1.25rem',
							marginTop: '1rem',
						}}
					>
						Read the following text and choose the correct option for each gap,
						focusing on the use of 'be going to' for future intentions.
					</Typography>

					<Box
						component='img'
						sx={{ width: '100%', height: 'auto', marginTop: '10px' }}
						alt='Madrid Image'
						src={img}
					/>
					<Stack
						sx={{
							display: 'flex',
							justifyContent: 'center',
							alignItems: 'center',
							gap: '1rem',
							padding: '0 1rem', 
						}}
					>
						<Typography
							sx={{
								fontSize: '1rem',
								fontWeight: 400,
								lineHeight: '1.3rem',
								marginTop: '1rem',
							}}
						>
							Yesterday, I met my friend Anna. She is excited because she is
							making plans for the summer. Currently, she is taking Spanish
							lessons because she <strong>(1)</strong>
							<input
								type='text'
								value={answers[1]}
								onChange={(e) => handleChange(e, 1)}
								style={{
									marginLeft: '0.5rem',
									width: 'auto',
									display: 'inline-block',
									border: '0',
									borderBottom: '1px solid black',
									outline: 'none',
								}}
							/>
							to travel to Spain. When I asked her about her itinerary, she
							mentioned she <strong>(2)</strong>
							<input
								type='text'
								value={answers[2]}
								onChange={(e) => handleChange(e, 2)}
								style={{
									marginLeft: '0.5rem',
									width: 'auto',
									display: 'inline-block',
									border: '0',
									borderBottom: '1px solid black',
									outline: 'none',
								}}
							/>
							visit Madrid first, as she <strong>(3)</strong>
							<input
								type='text'
								value={answers[3]}
								onChange={(e) => handleChange(e, 3)}
								style={{
									marginLeft: '0.5rem',
									width: 'auto',
									display: 'inline-block',
									border: '0',
									borderBottom: '1px solid black',
									outline: 'none',
								}}
							/>
							relatives there. She's unsure if she <strong>(4)</strong>
							<input
								type='text'
								value={answers[4]}
								onChange={(e) => handleChange(e, 4)}
								style={{
									marginLeft: '0.5rem',
									width: 'auto',
									display: 'inline-block',
									border: '0',
									borderBottom: '1px solid black',
									outline: 'none',
								}}
							/>
							stay with them or at a hotel. I was curious about whether she
							would travel alone, but she explained that she and her brother{' '}
							<strong>(5)</strong>
							<input
								type='text'
								value={answers[5]}
								onChange={(e) => handleChange(e, 5)}
								style={{
									marginLeft: '0.5rem',
									width: 'auto',
									display: 'inline-block',
									border: '0',
									borderBottom: '1px solid black',
									outline: 'none',
								}}
							/>
							go together. They <strong>(6)</strong>
							<input
								type='text'
								value={answers[6]}
								onChange={(e) => handleChange(e, 6)}
								style={{
									marginLeft: '0.5rem',
									width: 'auto',
									display: 'inline-block',
									border: '0',
									borderBottom: '1px solid black',
									outline: 'none',
								}}
							/>
							also thinking about visiting other cities like Barcelona and
							Valencia. Anna confessed they <strong>(7)</strong>
							<input
								type='text'
								value={answers[7]}
								onChange={(e) => handleChange(e, 7)}
								style={{
									marginLeft: '0.5rem',
									width: 'auto',
									display: 'inline-block',
									border: '0',
									borderBottom: '1px solid black',
									outline: 'none',
								}}
							/>
							not decided on all the details yet. She <strong>(8)</strong>
							<input
								type='text'
								value={answers[8]}
								onChange={(e) => handleChange(e, 8)}
								style={{
									marginLeft: '0.5rem',
									width: 'auto',
									display: 'inline-block',
									border: '0',
									borderBottom: '1px solid black',
									outline: 'none',
								}}
							/>
							to start packing soon and <strong>(9)</strong>
							<input
								type='text'
								value={answers[9]}
								onChange={(e) => handleChange(e, 9)}
								style={{
									marginLeft: '0.5rem',
									width: 'auto',
									display: 'inline-block',
									border: '0',
									borderBottom: '1px solid black',
									outline: 'none',
								}}
							/>
							buy a travel guide. Lastly, she hopes they <strong>(10)</strong>
							<input
								type='text'
								value={answers[10]}
								onChange={(e) => handleChange(e, 10)}
								style={{
									marginLeft: '0.5rem',
									width: 'auto',
									display: 'inline-block',
									border: '0',
									borderBottom: '1px solid black',
									outline: 'none',
								}}
							/>
							have a great time.
						</Typography>

						<FormPostToDB
							sx={{ overflow: 'hidden' }}
							formId={formId}
							objectAnswers={answers}
							exerciseNum={exerciseNum}
						/>
					</Stack>
				</Stack>

				{/* Opciones */}
				<Box
					sx={{
						display: 'flex',
						justifyContent: 'flex-start',
						alignItems: 'center',
						flexDirection: 'row',
						gap: '1.5rem',
						flexWrap: 'wrap',
						mt: 1,
					}}
				>
					{/* Opción 1 */}

					<Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
						<Box sx={{ marginRight: '8px', fontSize: '13px' }}>
							<b>1.</b>
						</Box>
						<Box sx={{ display: 'flex', flexDirection: 'column' }}>
							<Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
								A) is going to
							</Typography>
							<Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
								B) is
							</Typography>
							<Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
								C) is staying
							</Typography>
						</Box>
					</Box>

					{/* Opción 2 */}
					<Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
						<Box sx={{ marginRight: '8px', fontSize: '13px' }}>
							<b>2.</b>
						</Box>
						<Box sx={{ display: 'flex', flexDirection: 'column' }}>
							<Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
								A) is going to
							</Typography>
							<Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
								B) is staying
							</Typography>
							<Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
								C) is going
							</Typography>
						</Box>
					</Box>

					{/* Opción 3 */}
					<Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
						<Box sx={{ marginRight: '8px', fontSize: '13px' }}>
							<b>3.</b>
						</Box>
						<Box sx={{ display: 'flex', flexDirection: 'column' }}>
							<Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
								A) is going to
							</Typography>
							<Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
								B) is
							</Typography>
							<Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
								C) is staying
							</Typography>
						</Box>
					</Box>

					{/* Opción 4 */}
					<Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
						<Box sx={{ marginRight: '8px', fontSize: '13px' }}>
							<b>4.</b>
						</Box>
						<Box sx={{ display: 'flex', flexDirection: 'column' }}>
							<Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
								A) are going to
							</Typography>
							<Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
								B) is going to
							</Typography>
							<Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
								C) are staying
							</Typography>
						</Box>
					</Box>

					{/* Opción 5 */}
					<Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
						<Box sx={{ marginRight: '8px', fontSize: '13px' }}>
							<b>5.</b>
						</Box>
						<Box sx={{ display: 'flex', flexDirection: 'column' }}>
							<Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
								A) is going to
							</Typography>
							<Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
								B) are going to
							</Typography>
							<Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
								C) is
							</Typography>
						</Box>
					</Box>

					{/* Opción 6 */}
					<Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
						<Box sx={{ marginRight: '8px', fontSize: '13px' }}>
							<b>6.</b>
						</Box>
						<Box sx={{ display: 'flex', flexDirection: 'column' }}>
							<Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
								A) are going to
							</Typography>
							<Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
								B) is going to
							</Typography>
							<Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
								C) have
							</Typography>
						</Box>
					</Box>

					{/* Opción 7 */}
					<Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
						<Box sx={{ marginRight: '8px', fontSize: '13px' }}>
							<b>7.</b>
						</Box>
						<Box sx={{ display: 'flex', flexDirection: 'column' }}>
							<Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
								A) are going to
							</Typography>
							<Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
								B) is going to
							</Typography>
							<Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
								C) have
							</Typography>
						</Box>
					</Box>

					{/* Opción 8 */}
					<Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
						<Box sx={{ marginRight: '8px', fontSize: '13px' }}>
							<b>8.</b>
						</Box>
						<Box sx={{ display: 'flex', flexDirection: 'column' }}>
							<Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
								A) is going to
							</Typography>
							<Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
								B) are going to
							</Typography>
							<Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
								C) is
							</Typography>
						</Box>
					</Box>

					{/* Opción 9 */}
					<Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
						<Box sx={{ marginRight: '8px', fontSize: '13px' }}>
							<b>9.</b>
						</Box>
						<Box sx={{ display: 'flex', flexDirection: 'column' }}>
							<Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
								A) are going to
							</Typography>
							<Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
								B) is going to
							</Typography>
							<Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
								C) is
							</Typography>
						</Box>
					</Box>

					{/* Opción 10 */}
					<Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
						<Box sx={{ marginRight: '8px', fontSize: '13px' }}>
							<b>10.</b>
						</Box>
						<Box sx={{ display: 'flex', flexDirection: 'column' }}>
							<Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
								A) is going to
							</Typography>
							<Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
								B) are going to
							</Typography>
							<Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
								C) have
							</Typography>
						</Box>
					</Box>
				</Box>
			</Box>
		</>
	)
}
