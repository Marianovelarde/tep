import { useNavigate } from 'react-router-dom'
import { Stack, Typography, Box, Button } from '@mui/material'
import logo from '@/assets/imgLogin/LOGO.png'
import './PageNotFound.css'

const PageNotFound = () => {
	const navigate = useNavigate()

	return (
		<div>
			<Stack
				sx={{
					display: 'grid',
					gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
					height: '100vh',
				}}
			>
				<Box
					sx={{
						backgroundColor: '#164773',
						color: '#fff',
						display: 'flex',
						justifyContent: 'center',
						alignItems: 'center',
						padding: { xs: '20px', md: '0' },
						height: { md: '100vh' },
					}}
				>
					<Box
						sx={{
							width: { xs: '90%', md: '70%' },
							margin: '0 auto',
							display: 'flex',
							flexDirection: 'column',
							alignItems: 'center',
							gap: { xs: '20px', md: '30px' },
							textAlign: 'center',
							paddingTop: { xs: '60px', md: '0' },
						}}
					>
						<img
							src={logo}
							alt='logo'
							style={{ width: '100%', maxWidth: '250px' }}
						/>
					</Box>
				</Box>

				<Box
					sx={{
						backgroundColor: { xs: '#164773', md: '#ffffff' },
						height: { xs: 'auto', md: '100vh' },
						display: 'flex',
						flexDirection: 'column',
						justifyContent: 'center',
						alignItems: 'center',
						padding: { xs: '20px', md: '0' },
					}}
				>
					<Box
						sx={{
							width: { xs: '100%', md: '60%' },
							margin: '0 auto',
						}}
					>
						<Box
							sx={{
								padding: { xs: '40px', md: '0px' },
								backgroundColor: { xs: '#fff', md: 'none' },
								borderRadius: { xs: '20px', md: '0px' },
								textAlign: 'center',
								fontSize: { xs: '5.2rem', md: '10rem' },
							}}
						>
							<section className='error-container'>
								<span>
									<span>4</span>
								</span>
								<span>0</span>
								<span>
									<span>4</span>
								</span>
							</section>

							<Typography
								sx={{
									textAlign: 'center',
									fontSize: { xs: '1.5rem', md: '1.8rem' },
								}}
							>
								Oops, it seems you’re lost. There’s nothing here but don’t
								worry...
							</Typography>
							<Button
								onClick={() => navigate(-1)}
								sx={{
									width: '100%',
									backgroundColor: '#164773',
									color: '#fff',
									border: 'none',
									padding: '10px',
									fontSize: { xs: '1rem', md: '1.1rem' },
									fontWeight: 700,
									fontFamily: 'Montserrat, sans-serif',
									cursor: 'pointer',
									borderRadius: '3px',
									marginTop: '40px',
									'&:hover': {
										backgroundColor: '#0F3150',
									},
								}}
							>
								Go Back to continue learning
							</Button>
						</Box>
					</Box>
				</Box>
			</Stack>
		</div>
	)
}

export default PageNotFound
