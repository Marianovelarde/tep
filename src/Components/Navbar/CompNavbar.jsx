import { AppBar, Stack, Typography, useMediaQuery } from '@mui/material'
import CompInputSearch from '../Inputs/CompInputSearch'
import iconComment from '../../assets/icons/iconComment.svg'
import iconNotification from '../../assets/icons/iconNotification.svg'
import iconSearch from '../../assets/icons/iconSearch.svg'
import CompTooltipNavBar from '../tooltip/CompTooltipNavBar'
import CompTooltipAvatar from '../tooltip/CompTooltipAvatar'
import { useTheme } from '@emotion/react'
import menu from '../../assets/icons/menu.svg'
import Logo from '@/assets/imgLogin/LOGO.png'
import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import CompMenuTeacher from '../LateralMenu/CompMenuTeacher'
import CompAcordeonMenu from '../LateralMenu/CompAcordeonMenu'

const CompNavbar = () => {
	const theme = useTheme()
	const md = useMediaQuery(theme.breakpoints.up('md'))
	const sm = useMediaQuery(theme.breakpoints.up('sm'))
	const isMd = useMediaQuery(theme.breakpoints.down(''))

	const [openMenuLateral, setOpenMenuLateral] = useState(false)

	const navigate = useNavigate()
	const location = useLocation()
	const isContenidoRoute =
		location.pathname === '/homeTeacher/contenido' ||
		location.pathname === '/homeTeacher/estudiantes' ||
		location.pathname === '/homeTeacher/chat' ||
		location.pathname === '/homeTeacher/editProfile' ||
		location.pathname === '/homeTeacher/detalleActividad'
	const isUnitRoute = /^\/homeTeacher\/unit(1[0-3]|[1-9])$/.test(
		location.pathname,
	)

	return (
		<>
			<AppBar
				sx={{
					width:
						(isContenidoRoute || isUnitRoute) && md
							? 'calc(100% - 300px)'
							: '100%',
					display: 'flex',
					height: '64px',
					maxHeight: '100%',
					flexDirection: 'row',
					justifyContent: 'space-between',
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
						display: 'flex',
						flexDirection: 'row',
						justifyContent: 'left',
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
					{!isContenidoRoute && !isUnitRoute && md && (
						<img
							src={Logo}
							style={{ width: '90px', marginInline: '30px', cursor: 'pointer' }}
							onClick={() => navigate('/homeTeacher')}
						/>
					)}
					<Typography
						variant='h5'
						color='#F2F2F2'
						fontSize={!md && '14px'}
						fontWeight={!md && 600}
						textAlign='center'
						sx={{ margin: '0px auto', opacity: '50%' }}
					>
						Hello,Teacher!
					</Typography>
					{md && (
						<>
							<CompInputSearch width={'338px'} placeholder={'Buscar'} />
						</>
					)}
					{md && <CompAcordeonMenu />}
				</Stack>

				<Stack
					sx={{
						height: '100%',
						display: 'flex',
						flexDirection: 'row',
						justifyContent: 'start',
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

			{!md && (
				<Stack sx={{ zIndex: 100 }}>
					<CompMenuTeacher
						open={openMenuLateral}
						setOpen={setOpenMenuLateral}
					/>
				</Stack>
			)}
		</>
	)
}

export default CompNavbar
