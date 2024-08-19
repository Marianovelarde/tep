import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    books: [
        {
            id: 1,
            title: 'REAL WORLD A1',
            description: 'Descripción del material asignado.',
            progress: 50,
            date: 'xx/xx/xxxx',
            link: '/homeStudent/content/1',
            bookCode: 'A1', // Agregamos el código del libro
        },
        {
            id: 2,
            title: 'REAL WORLD A2',
            description: 'Descripción del material asignado.',
            progress: 70,
            date: 'yy/yy/yyyy',
            link: '/homeStudent/content/2',
            bookCode: 'A2', // Agregamos el código del libro
        },
    ],
    selectedBook: null,
}

const booksSlice = createSlice({
    name: 'books',
    initialState,
    reducers: {
        selectBook: (state, action) => {
            state.selectedBook = state.books.find(book => book.id === action.payload)
        },
    },
})

// Selector para obtener el libro seleccionado
export const selectSelectedBook = (state) => state.books.selectedBook

export const { selectBook } = booksSlice.actions
export default booksSlice.reducer
