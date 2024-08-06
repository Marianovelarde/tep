import React from 'react'
import { useSelector } from 'react-redux'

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
	// Libros desde estado global redux
	//===========================================
	const books = useSelector((state) => state.books.books)

	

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
