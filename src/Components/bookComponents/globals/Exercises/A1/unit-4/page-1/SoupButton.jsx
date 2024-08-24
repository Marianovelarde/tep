import { Button, Typography } from '@mui/material'

export default function SoupButton({ fx, letter }) {
	return (
		<Button onClick={fx} disableElevation>
			<Typography
				sx={{
					fontSize: '1rem',
					fontWeight: 'bold',
					margin: '.5rem',
				}}
			>
				{letter}
			</Typography>
		</Button>
	)
}
