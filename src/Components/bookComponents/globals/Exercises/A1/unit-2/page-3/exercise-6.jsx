import * as React from 'react'
import { useState } from 'react'
import Box from '@mui/material/Box'
import { Typography, Button } from '@mui/material'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'

const formId = 'a1-u2-p3-e6'
const exerciseNum = '6'
const exerciseTitle = '6.- Possessions and Common Objects'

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
	const [answer, setAnswer] = useState([])
	const items = [
		'Stapler',
		'Blackboard',
		'Desk',
		'Printer',
		'Pencil',
		'Whiteboard Marker',
		'Computer',
		'Globe',
		'Scissors',
		'Calculator',
		'Bookshelf',
		'Eraser',
		'Notebook',
		'Projector',
		'Paper Clips',
	]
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
				paddingY: '2rem',
			}}
		>
			<Typography
				sx={{
					fontSize: '1rem',
					fontWeight: 400,
					paddingLeft: '2rem',
					lineHeight: '1.25rem',
				}}
			>
				Place each word under either "Office Objects" or "Classroom Objects".
				Some words may fit into both categories.
			</Typography>
			<Box
				sx={{
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
					gap: '3rem',
				}}
			>
				<table
					style={{
						height: '15rem',
						width: '35rem',
						border: '1px solid #8988AA',
						borderCollapse: 'collapse',
					}}
				>
					<thead style={{ height: '2.5rem' }}>
						<tr>
							<th
								style={{
									width: '50%',
									backgroundColor: '#164773',
									color: 'white',
									fontSize: '14px',
									fontFamily: 'Inter',
									fontWeight: 700,
									textAlign: 'start',
									paddingLeft: '0.75rem',
								}}
							>
								Office objects
							</th>
							<th
								style={{
									width: '50%',
									backgroundColor: '#164773',
									color: 'white',
									fontSize: '14px',
									fontFamily: 'Inter',
									fontWeight: 700,
									textAlign: 'start',
									paddingLeft: '0.75rem',
								}}
							>
								Classroom objects
							</th>
						</tr>
					</thead>
					<tbody style={{ height: '12.5rem' }}>
						<tr>
							<td style={{ border: '1px solid #8988AA' }}></td>
							<td style={{ border: '1px solid #8988AA' }}></td>
						</tr>
						<tr>
							<td style={{ border: '1px solid #8988AA' }}></td>
							<td style={{ border: '1px solid #8988AA' }}></td>
						</tr>
						<tr>
							<td style={{ border: '1px solid #8988AA' }}></td>
							<td style={{ border: '1px solid #8988AA' }}></td>
						</tr>
						<tr style={{ border: '1px solid #8988AA' }}>
							<td style={{ border: '1px solid #8988AA' }}></td>
							<td style={{ border: '1px solid #8988AA' }}></td>
						</tr>
						<tr>
							<td style={{ border: '1px solid #8988AA' }}></td>
							<td style={{ border: '1px solid #8988AA' }}></td>
						</tr>
					</tbody>
				</table>

				<Box
					sx={{
						display: 'flex',
						flexWrap: 'wrap',
						rowGap: '1rem',
						columnGap: '3rem',
						justifyContent: 'center',
						width: '60vw',
					}}
				>
					{items.map((item, index) => (
						<Button key={index} variant='text' sx={{ padding: 0 }}>
							<Typography
								sx={{ fontSize: '1rem', fontWeight: 700, color: 'black' }}
							>
								{index + 1}. {item}
							</Typography>
						</Button>
					))}
				</Box>
			</Box>
		</Box>
	)
}
