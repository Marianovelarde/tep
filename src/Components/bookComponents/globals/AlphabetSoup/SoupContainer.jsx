import { Stack } from '@mui/material'

export default function SoupContainer({ children }) {
	return (
		<Stack
			direction='column'
			sx={{
				gap: 0,
				background: '#fff7ab',
				border: '4px solid #718ebf',
				borderRadius: '30px',
				padding: '.5rem',
				marginTop: {
					xs:'1rem',
					sm:'2rem'},
			}}
		>
			{children}
		</Stack>
	)
}
