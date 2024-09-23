import { Button, Stack, useMediaQuery } from '@mui/material'
import { Link, Outlet, useLocation } from 'react-router-dom'
import CompNavbar from '../Components/Navbar/CompNavbar'
import CompMenuTeacher from '../Components/LateralMenu/CompMenuTeacher'
import { useTheme } from '@mui/material'

const LayoutPublic = () => {
	const theme = useTheme()
	const md = useMediaQuery(theme.breakpoints.up('md'))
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
		<div>
			{(isContenidoRoute || isUnitRoute) && <CompMenuTeacher />}
			<Stack
				sx={{
					marginLeft: (isContenidoRoute || isUnitRoute) && md ? '300px' : '0px',
				}}
			>
				<CompNavbar />
				<Outlet />
			</Stack>
		</div>
	)
}
export default LayoutPublic
