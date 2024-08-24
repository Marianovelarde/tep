import { Button, Typography } from '@mui/material'

export default function SoupDisable({ letter }) {
	return (
		<Button disabled disableElevation>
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
