import { AppBar, Stack, Typography, useMediaQuery } from '@mui/material'
import CompInputSearch from '../Inputs/CompInputSearch'
import iconComment from '../../assets/icons/iconComment.svg'
import iconNotification from '../../assets/icons/iconNotification.svg'
import iconSearch from '../../assets/icons/iconSearch.svg'
import CompTooltipNavBar from '../tooltip/CompTooltipNavBar'
import CompTooltipAvatar from '../tooltip/CompTooltipAvatar'
import { useTheme } from '@emotion/react'
import menu from '../../assets/icons/menu.svg'
import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const CompNavbarAdmin = () => {
	const theme = useTheme()
	const md = useMediaQuery(theme.breakpoints.up('md'))
	const sm = useMediaQuery(theme.breakpoints.up('sm'))
	const isMd = useMediaQuery(theme.breakpoints.down(''))

	const [openMenuLateral, setOpenMenuLateral] = useState(false)

	return (
		<>
			<AppBar
				sx={{
					width: md ? 'calc(100% - 300px)' : '100%',
					display: 'flex',
					height: '64px',
					maxHeight: '100%',
					flexDirection: 'row',
					justifyContent: 'center',
					alingItems: 'center',
					position: 'fixed',
					boxShadow: '0px 0px 5px 0px rgba(0,0,0,0.5)',
					paddingLeft: sm ? '40px' : '20px',
					paddingRight: sm ? '40px' : '20px',
					gap: '20px',
				}}
				backgroundColor='#164773'
				zIndex={0}
			>
				<Stack
					sx={{
						height: '100%',
						width: '100%',
						display: 'flex',
						flexDirection: 'row',
						justifyContent: 'end',
						alignItems: 'center',
						gap: { xs: '40px', md: '100px' },
						zIndex: 4,
					}}
				>
					{!md && (
						<img
							src={menu}
							alt=''
							onClick={() => setOpenMenuLateral(!openMenuLateral)}
						/>
					)}
					{md && (
						<>
							<CompInputSearch width={'338px'} placeholder={'Buscar'} />
						</>
					)}
				</Stack>

				<Stack
					sx={{
						height: '100%',
						width: '100%',
						display: 'flex',
						flexDirection: 'row',
						justifyContent: 'end',
						alignItems: 'center',
						gap: md ? '30px' : '20px',
					}}
				>
					{!md && <CompTooltipNavBar icon={iconSearch} text='Buscar' />}
					{md && <CompTooltipNavBar icon={iconComment} text='Comentarios' />}
					<CompTooltipNavBar icon={iconNotification} text='Notificaciones' />
					<CompTooltipAvatar zIndex={4} />
				</Stack>
			</AppBar>
		</>
	)
}

export default CompNavbarAdmin
