import {
	Box,
	Pagination,
	Stack,
	Typography,
	useMediaQuery,
} from '@mui/material'
import CompCardStudyMaterial from '../../Components/Cards/CompCardStudyMaterial.jsx'
import { useTheme } from '@emotion/react'
import { AdvertisingLetter, BookCardContainer } from '../../Components/index.js'

const PageHomeStudent = () => {
	const theme = useTheme()
	const isDesktop = useMediaQuery(theme.breakpoints.up('md'))

	return (
		<Box sx={{ backgroundColor: '#EDEDED' }}>
			<Stack
				sx={{
					mt: '80px',
					ml: isDesktop ? '88px' : '30px',
					mr: isDesktop ? '88px' : '30px',
				}}
			>
				<AdvertisingLetter />

				<Typography
					sx={{
						color: '#1F2633',
						fontSize: isDesktop ? '25px' : '16px',
						fontWeight: '700',
						lineHeight: '48px',
						mt: isDesktop ? '76px' : '41px',
						mb: isDesktop ? '16px' : '20px',
					}}
				>
					Mi material de estudio
				</Typography>

				<BookCardContainer />
			</Stack>
		</Box>
	)
}

export default PageHomeStudent
