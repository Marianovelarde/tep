import { Box, useMediaQuery, useTheme } from '@mui/material'
// import CompInputSearch from '../Inputs/CompInputSearch'
// import iconSearch from '../../assets/icons/iconSearch.svg'
import iconComment from '../../assets/icons/iconComment.svg'
import iconNotification from '../../assets/icons/iconNotification.svg'
import menu from '../../assets/icons/menu.svg'
import CompTooltipNavBar from '../tooltip/CompTooltipNavBar'
import CompTooltipAvatar from '../tooltip/CompTooltipAvatar'
// import { useState } from 'react'
// import { useLocation, useNavigate } from 'react-router-dom'

const CompNavbarAdmin = ({ toggleDrawer, setToggleDrawer}) => {
	const theme = useTheme()
	const md = useMediaQuery(theme.breakpoints.up('md'))

	return (
		<>
			<Box
        component='nav'
				sx={{
					display: 'flex',
          width: {xs: '100dvw', md: 'unset'},
					height: '64px',
					justifyContent: 'center',
					alingItems: 'center',
					paddingX: {xs: '20px', sm: '40px'},
          backgroundColor: '#164773',
					gap: '20px',
          zIndex: 0,
				}}
			>
        {/* menu icon */}
				<Box
					sx={{
						display: 'flex',
						alignItems: 'center',
						zIndex: 4,
					}}
				>
					{!md && (
						<img
							src={menu}
							alt='Menu Icon'
							onClick={() => setToggleDrawer(!toggleDrawer)}
						/>
					)}
					{/* {md && <CompInputSearch placeholder='Buscar' />} */}
				</Box>

				<Box
					sx={{
						height: '100%',
						width: '100%',
						display: 'flex',
						flexDirection: 'row',
						justifyContent: 'end',
						alignItems: 'center',
						gap: {xs: '20px', md: '30px' },
					}}
				>
					{/* {!md && <CompTooltipNavBar icon={iconSearch} text='Buscar' />} */}
					<CompTooltipNavBar icon={iconComment} text='Comentarios' />
					<CompTooltipNavBar icon={iconNotification} text='Notificaciones' />
					<CompTooltipAvatar zIndex={4} />
				</Box>
			</Box>
		</>
	)
}

export default CompNavbarAdmin
