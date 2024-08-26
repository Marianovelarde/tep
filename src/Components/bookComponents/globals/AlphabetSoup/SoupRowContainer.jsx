import { Stack } from '@mui/material'

export default function SoupRowContainer({ children }) {
	return (
		<Stack direction='row' sx={{ gap: 0, justifyContent: 'space-around' }}>
			{children}
		</Stack>
	)
}
