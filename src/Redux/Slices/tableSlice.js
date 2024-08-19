import { createSlice } from '@reduxjs/toolkit'
import { selectSelectedBook } from './bookSlice'

const initialState = {
    items: [], // Inicialmente vacío, se llenará dinámicamente
}

const tableSlice = createSlice({
    name: 'table',
    initialState,
    reducers: {
        setItems: (state, action) => {
            state.items = action.payload
        },
    },
})

export const { setItems } = tableSlice.actions

export const fetchUnitsForBook = () => (dispatch, getState) => {
    const selectedBook = selectSelectedBook(getState())
    if (!selectedBook) return

    const items = Array.from({ length: 12 }, (_, index) => ({
        id: index + 1,
        unit: `Unidad ${index + 1}`,
        status: index % 2 === 0 ? 'En progreso' : 'Pendiente',
        link: `/book/${selectedBook.bookCode}/unit-${index + 1}/page-1`,
    }))

    dispatch(setItems(items))
}

export const selectItems = (state) => state.table.items

export default tableSlice.reducer
