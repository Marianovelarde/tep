import React from 'react'
import { useTheme } from '@emotion/react'
import { Box, LinearProgress, Typography, useMediaQuery } from '@mui/material'
import { ImagenLibros } from '../../assets'
import { Link } from 'react-router-dom'

export default function BookCard({ title, description, progress, date, link }) {
  const theme = useTheme()
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'))

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        height: isDesktop ? '382.72px' : '307.85px',
      }}
    >
      <Box
        sx={{
          width: '100%',
          height: '228.57px', // Keep this height constant for both desktop and mobile
          backgroundImage: `url(${ImagenLibros})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          borderTopLeftRadius: '10px',
          borderTopRightRadius: '10px',
          position: 'relative',
        }}
      >
        <Typography
          variant='h4'
          sx={{
            fontSize: isDesktop ? '64px' : '16px',
            fontWeight: '700',
            lineHeight: isDesktop ? '48px' : '13.12px',
            color: '#1F2633',
            position: 'absolute',
            bottom: '16px',
            left: '16px',
          }}
        >
          {title}
        </Typography>
      </Box>
      <Box
        sx={{
          display: 'flex',
          flexDirection: isDesktop ? 'row' : 'column',
          p: isDesktop ? 2 : 1,
          gap: isDesktop ? 2 : '5px', // Adding gap for spacing
          justifyContent: isDesktop ? 'space-between' : 'flex-start',
          backgroundColor: '#FFFFFF',
          borderBottomLeftRadius: '10px',
          borderBottomRightRadius: '10px',
          height: isDesktop ? '154px' : '205px',
        }}
      >
        {isDesktop ? (
          <>
            <Box sx={{ width: '25%', mt: '34px' }}>
              <Typography
                variant='h6'
                sx={{
                  fontWeight: '600',
                  fontSize: '18px',
                  lineHeight: '27px',
                  color: '#303972',
                }}
              >
                Descripción
              </Typography>
              <Typography
                variant='body2'
                sx={{
                  fontWeight: '400',
                  fontSize: '14px',
                  lineHeight: '21px',
                  color: '#A098AE',
                }}
              >
                {description}
              </Typography>
            </Box>
            <Box sx={{ width: '25%', textAlign: 'center', mt: '34px' }}>
              <Typography
                variant='h6'
                sx={{
                  fontWeight: '400',
                  fontSize: '14px',
                  lineHeight: '21px',
                  color: '#A098AE',
                }}
              >
                Progreso
              </Typography>
              <LinearProgress variant='determinate' value={progress} sx={{ my: 1 }} />

              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography
                  variant='body2'
                  sx={{
                    fontWeight: '500',
                    fontSize: '14px',
                    lineHeight: '20.3px',
                    color: '#475367',
                  }}
                >
                  Material realizado
                </Typography>
                <Typography
                  variant='body2'
                  sx={{
                    fontWeight: '600',
                    fontSize: '14px',
                    lineHeight: '20.3px',
                    color: '#475367',
                  }}
                >
                  {progress}%
                </Typography>
              </Box>
            </Box>
            <Box sx={{ width: '25%', textAlign: 'center', mt: '38px' }}>
              <Typography
                variant='h6'
                sx={{
                  fontWeight: '400',
                  fontSize: '14px',
                  lineHeight: '21px',
                  color: '#A098AE',
                  mb: 2,
                  mt: 1,
                }}
              >
                Fecha de asignación
              </Typography>
              <Typography
                variant='body2'
                sx={{
                  fontWeight: '400',
                  fontSize: '14px',
                  lineHeight: '21px',
                  color: '#A098AE',
                }}
              >
                {date}
              </Typography>
            </Box>
            <Box sx={{ width: '25%', textAlign: 'center', mt: '80px' }}>
              <Typography
                variant='h6'
                sx={{
                  cursor: 'pointer',
                  fontWeight: '600',
                  fontSize: '20px',
                  lineHeight: '30px',
                  color: '#475367',
                  textDecoration: 'underline',
                }}
                component={Link}
                to={link}
              >
                Ver contenido
              </Typography>
            </Box>
          </>
        ) : (
          <>
            <Box>
              <Typography
                variant='h6'
                sx={{
                  textAlign: 'center',
                  fontWeight: '400',
                  fontSize: '10px',
                  lineHeight: '15px',
                }}
              >
                Progreso
              </Typography>
              <LinearProgress
                variant='determinate'
                value={progress}
                sx={{
                  my: 1,
                  width: '100%', // Ajusta el ancho al valor que prefieras
                }}
              />
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography
                  variant='body2'
                  sx={{
                    color: '#475367',
                    fontSize: '10px',
                    fontWeight: '500',
                    lineHeight: '14.5px',
                  }}
                >
                  Material realizado
                </Typography>
                <Typography
                  variant='body2'
                  sx={{
                    color: '#475367',
                    fontSize: '10px',
                    fontWeight: '600',
                    lineHeight: '14.5px',
                  }}
                >
                  {progress}%
                </Typography>
              </Box>
            </Box>
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'space-between',
              }}
            >
              <Box sx={{ width: '45%' }}>
                <Typography
                  variant='h6'
                  sx={{
                    color: '#303972',
                    fontSize: '12px',
                    fontWeight: '600',
                    lineHeight: '14.63px',
                  }}
                >
                  Descripción
                </Typography>
                <Typography
                  variant='body2'
                  sx={{
                    color: '#A098AE',
                    fontSize: '10px',
                    fontWeight: '400',
                    lineHeight: '15px',
                  }}
                >
                  {description}
                </Typography>
              </Box>
              <Box sx={{ width: '45%', textAlign: 'right' }}>
                <Typography
                  variant='h6'
                  sx={{
                    color: '#A098AE',
                    fontSize: '12px',
                    fontWeight: '400',
                    lineHeight: '18px',
                  }}
                >
                  Fecha de asignación
                </Typography>
                <Typography
                  variant='body2'
                  sx={{
                    color: '#A098AE',
                    fontSize: '10px',
                    fontWeight: '400',
                    lineHeight: '15px',
                  }}
                >
                  {date}
                </Typography>
              </Box>
            </Box>
            <Box>
              <Typography
                variant='h6'
                sx={{
                  cursor: 'pointer',
                  color: '#475367',
                  fontSize: '10px',
                  fontWeight: '600',
                  lineHeight: '12.19px',
                  textAlign: 'center',
                  textDecoration: 'underline',
                }}
                component={Link}
                to={link}
              >
                Ver contenido
              </Typography>
            </Box>
          </>
        )}
      </Box>
    </Box>
  )
}
