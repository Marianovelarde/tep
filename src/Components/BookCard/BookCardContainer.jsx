import React from 'react'
import BookCard from './BookCard'
import { Box, useMediaQuery } from '@mui/material'
import { useTheme } from '@emotion/react'

export default function BookCardContainer() {
	//===========================================
	// Brackpoints
	//===========================================
	const theme = useTheme()
	const isDesktop = useMediaQuery(theme.breakpoints.up('md'))

	//===========================================
	// Objeto hardcoded
	//===========================================
	const books = [
		{
			title: 'REAL WORLD A1',
			description: 'Descripción del material asignado.',
			progress: 50,
			date: 'xx/xx/xxxx',
			link: '/contenido/real-world-a1',
		},
		{
			title: 'REAL WORLD A2',
			description: 'Descripción del material asignado.',
			progress: 70,
			date: 'yy/yy/yyyy',
			link: '/contenido/real-world-a2',
		},
	]
	//===========================================
	// Mapeado para generar BookCards
	//===========================================
	return (
		<Box>
			{books.map((book, index) => (
				<Box key={index} sx={{ mb: isDesktop ? '31px' : '37px' }}>
					<BookCard
						title={book.title}
						description={book.description}
						progress={book.progress}
						date={book.date}
						link={book.link}
					/>
				</Box>
			))}
		</Box>
	)
}
