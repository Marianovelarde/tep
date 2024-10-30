import { createSlice } from '@reduxjs/toolkit'

const initialState = {
	user: null,
	token: localStorage.getItem('token') || null,
}

const userSlice = createSlice({
	name: 'user',
	initialState,
	reducers: {
		loginSuccess: (state, action) => {
			state.user = action.payload.user
			state.token = action.payload.token
			localStorage.setItem('token', action.payload.token)
		},
		logout: (state) => {
			state.user = null
			state.token = null
			localStorage.removeItem('token')
		},
	},
})
export const selectToken = (state) => state.user.token;
export const userInfo = (state) => state.user.user

export const { loginSuccess, logout } = userSlice.actions
export default userSlice.reducer
