import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import { Box, Stack, Typography, useMediaQuery } from '@mui/material'
import { useTheme } from '@emotion/react'
import { selectBook, selectSelectedBook } from '../../Redux/Slices/bookSlice'
import { fetchUnitsForBook } from '../../Redux/Slices/tableSlice'
import { BookCard, ContentTable } from '../../Components'

const PageContent = () => {
    const { bookId } = useParams() // Extrae el parámetro bookId de la URL
    const theme = useTheme()
    const isDesktop = useMediaQuery(theme.breakpoints.up('md'))
    const dispatch = useDispatch()
    const selectedBook = useSelector(selectSelectedBook)

    useEffect(() => {
        if (bookId) {
            dispatch(selectBook(Number(bookId))) // Selecciona el libro
        }
    }, [dispatch, bookId])

    useEffect(() => {
        if (selectedBook) {
            dispatch(fetchUnitsForBook()) // Obtiene las unidades para el libro seleccionado
        }
    }, [dispatch, selectedBook])

    if (!selectedBook) {
        return <Typography>Loading...</Typography>
    }

    return (
        <Box sx={{ backgroundColor: '#EDEDED' }}>
            <Stack
                sx={{
                    mt: '80px',
                    ml: isDesktop ? '88px' : '30px',
                    mr: isDesktop ? '88px' : '30px',
                }}
            >
                <Typography
                    sx={{
                        color: '#1F2633',
                        fontSize: isDesktop ? '25px' : '16px',
                        fontWeight: '700',
                        lineHeight: '48px',
                        mt: isDesktop ? '63px' : '46px',
                        mb: isDesktop ? '16px' : '20px',
                    }}
                >
                    Mi material de estudio
                </Typography>

                <BookCard
                    id={selectedBook.id}
                    title={selectedBook.title}
                    description={selectedBook.description}
                    progress={selectedBook.progress}
                    date={selectedBook.date}
                    link={selectedBook.link}
                />

                <Typography
                    sx={{
                        color: '#1F2633',
                        fontSize: isDesktop ? '25px' : '16px',
                        fontWeight: '700',
                        lineHeight: '48px',
                        mt: isDesktop ? '35px' : '46px',
                        mb: isDesktop ? '19px' : '20px',
                        display: isDesktop ? 'block' : 'none',
                    }}
                >
                    Contenido
                </Typography>

                <ContentTable />
            </Stack>
        </Box>
    )
}

export default PageContent
