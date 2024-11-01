import React, { useState, useEffect } from 'react'
import { Grid, Paper, Typography, Box } from '@mui/material'

const words = [
	'AIRPLANE',
	'BUS',
	'TRAIN',
	'TAXI',
	'BICYCLE',
	'SHIP',
	'SCOOTER',
	'SUBWAY',
	'CAR',
	'TRAM',
	'HELICOPTER',
	'MOTORBIKE',
	'FERRY',
	'YACHT',
	'BALLOON',
	'TRUCK',
	'VAN',
	'SAILBOAT',
	'CABLECAR',
	'HOVERCRAFT',
]

const grid = [
	'AIRPLANE','GASEW','BUS',
	'TRAIN','Y','TAXI','QWRUHS',
	'BICYCLE','AZXBG','SHIP',
    'MKOPU','SCOOTER','OIRMK',
	'SUBWAY','JCRLVG','CAR',
	'TRAM','BD','HELICOPTER',
	'MOTORBIKE','F','FERRY',
    'UKWV','YACHT','BALLOON',
    'Z','TRUCK','PNVBHITS',
	'VAN','SAILBOAT','CABLECAR',
    'HSD','HOVERCRAFT','KHJ'
]

const SearchWords = ({ answers, setAnswers }) => {
	const [selectedCells, setSelectedCells] = useState([])
	const [foundWords, setFoundWords] = useState([])

	const handleCellClick = (row, col) => {
		const newSelectedCells = [...selectedCells, { row, col }]
		setSelectedCells(newSelectedCells)

		const selectedWord = newSelectedCells
			.map((cell) => grid[cell.row][cell.col])
			.join('')

		if (
			words.includes(selectedWord) &&
			!foundWords.some((word) => word.word === selectedWord)
		) {
			const foundWordDetails = {
				word: selectedWord,
				cells: [...newSelectedCells],
			}
			setFoundWords([...foundWords, foundWordDetails])

			const newAnswers = { ...answers }
			const nextEmptyIndex = Object.values(newAnswers).findIndex(
				(value) => value === '',
			)
			if (nextEmptyIndex !== -1) {
				newAnswers[nextEmptyIndex + 1] = selectedWord
				setAnswers(newAnswers)
			}
			resetSelection()
		}
	}

	const resetSelection = () => {
		setSelectedCells([])
	}

	useEffect(() => {
		if (selectedCells.length === 0) return
		const checkWord = setTimeout(() => {
			resetSelection()
		}, 1000)
		return () => clearTimeout(checkWord)
	}, [selectedCells])

	return (
		<Box sx={{ mt: 2, mx:'auto', width: {xs :'80%',sm:'70%',md:'90%',lg:'95%'}, maxHeight:{lg:'50vh'}}}>
			<Box
				sx={{
					p: 2,
					bgcolor: '#FFF6A9', 
					borderRadius: '10px',
					display: 'inline-block',
				}}
			>
				<Grid container spacing={{xs:0.1, sm:0.3, md:0.3, lg:0.3}}>
					{grid.map((row, rowIndex) =>
						row.split('').map((letter, colIndex) => {
							const isSelected = selectedCells.some(
								(cell) => cell.row === rowIndex && cell.col === colIndex,
							)
							const isFound = foundWords.some((wordObj) =>
								wordObj.cells.some(
									(cell) => cell.row === rowIndex && cell.col === colIndex,
								),
							)

							return (
								<Grid item key={`${rowIndex}-${colIndex}`}>
									<Paper
										elevation={3}
										sx={{
											height: {xs :15,sm:25,md:27,lg:34},
											width: {xs :15,sm:25,md:37,lg:40},
											display: 'flex',
											justifyContent: 'center',
											alignItems: 'center',
											cursor: 'pointer',
                                            fontSize: {xs :'12px',sm:'14px',md:'16px'},
											bgcolor: isSelected
												? '#ffff'
												: isFound
												? '#ffff'
												: '#FFF6A9', 
											textDecoration: isFound ? 'line-through' : 'none',
										}}
										onClick={() => handleCellClick(rowIndex, colIndex)}
									>
										<Typography variant='caption' sx={{ fontWeight: 'bold' }}>
											{letter}
										</Typography>
									</Paper>
								</Grid>
							)
						}),
					)}
				</Grid>
			</Box>

			<Typography variant='subtitle1' gutterBottom sx={{ my: 2 }}>
				Palabras encontradas:
			</Typography>
			<Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
				{words.map((word, index) => (
					<Typography
						key={index}
						variant='body2'
						sx={{
							textDecoration: foundWords.some((w) => w.word === word)
								? 'line-through'
								: 'none',
							color: foundWords.some((w) => w.word === word)
								? 'text.disabled'
								: 'text.primary',
						}}
					>
						{word}
					</Typography>
				))}
			</Box>
		</Box>
	)
}

export default SearchWords
