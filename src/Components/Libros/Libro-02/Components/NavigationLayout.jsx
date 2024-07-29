import { useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import ArrowLeft from '@/Icons/ArrowLeft'
import ArrowRight from '@/Icons/ArrowRight'
import PageContainer from '@/Components/bookComponents/a2/ui/PageContainer/PageContainer'
import './NavigationLayout.css'

export default function NavigationLayout({ children, current, pages }) {
	const { pathname } = useLocation()
	const navigate = useNavigate()

	// delete the page number of the url, change from /A2/book/unit-1/page-0
	// to /A2/book/unit-1
	const defaultUrl = pathname.split('/').slice(0, -1).join('/')

	// allows to change the page withe the arrows on the keyboard
	const handleKeyDown = (event) => {
		if (event.key === 'ArrowLeft' && current > 1) {
			navigate(`${defaultUrl}/page-${current - 1}`)
		} else if (event.key === 'ArrowRight' && current < pages) {
			navigate(`${defaultUrl}/page-${current + 1}`)
		}
	}

	useEffect(() => {
		window.addEventListener('keydown', handleKeyDown)
		return () => {
			window.removeEventListener('keydown', handleKeyDown)
		}
	}, [current, pages, defaultUrl, history])

	return (
		<div className='navigation-layout'>
			{/* The page content is rendered here */}
			<PageContainer>{children}</PageContainer>
			<div className='navigation-layout__buttons'>
				<NavigationLayoutLinks
					current={current}
					pages={pages}
					defaultUrl={defaultUrl}
				/>
				<div className='navigation-layout__footer'>
					<div>Icons</div>
					<div>Timer</div>
				</div>
			</div>
		</div>
	)
}

const NavigationLayoutLinks = ({ defaultUrl, current, pages }) => {
	return (
		<div className='navigation-layout__links'>
			<div className='navigation-layout__left'>
				<Link
					className={`${current === 1 ? 'navigation-layout__disabled' : ''}`}
					to={`${defaultUrl}/page-${current - 1}`}
				>
					<ArrowLeft />
				</Link>
			</div>
			<div className='navigation-layout__right'>
				<Link
					to={`${defaultUrl}/page-${current + 1}`}
					className={`${
						current === pages ? 'navigation-layout__disabled' : ''
					}`}
				>
					<ArrowRight />
				</Link>
			</div>
		</div>
	)
}
