import { Box, Stack } from '@mui/material'
import ModalHandler from '../ModalHandler/ModalHandler'
import './PageContainer.css'
import { Colors } from '@/utils/Colors'

export default function PageContainer({ firstPage, secondPage }) {
	const img_shadow = '0 3px 3px rgba(0, 0, 0, 0.15)'
	return (
		<Stack
			sx={{
				display: 'flex',
				flexDirection: {
					xs: 'column',
					sm: 'row',
				},
				width: '85%',
				rowGap: '1rem',
				columnGap: '1rem',
				padding: '.5rem',
			}}
		>
			{/* Pagina par */}
			<Box sx={{ width: '100%' }}>
				<ModalHandler exercises={firstPage.exercises} />
				<img
					src={firstPage.urlImage}
					alt='pag1'
					width='100%'
					style={{ boxShadow: img_shadow }}
				/>
			</Box>

			{/* Pagina impar */}
			<Box sx={{ width: '100%' }}>
				{secondPage.urlImage && (
					<>
						<ModalHandler exercises={secondPage.exercises} />
						<img
							src={secondPage.urlImage}
							alt='pag2'
							width='100%'
							style={{ boxShadow: img_shadow }}
						/>
					</>
				)}
			</Box>
		</Stack>
	)
}
