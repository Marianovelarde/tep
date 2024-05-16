import React from 'react';
import { Container, Box, Typography, Rating, Button } from '@mui/material';

const CalificaLaClase = () => {
  const RatingStar = () => {
    return (
      <Box
        sx={{
          width: 58.13,
          height: 54.9,
          bgcolor: '#FFCB45',
          '&:hover': {
            bgcolor: '#D1D1D1',
          },
        }}
      />
    );
  };

  const Vector = () => {
    return (
      <Box
        sx={{
          
          bgcolor: '#D1D1D1',
        }}
      />
    );
  };

  return (
    <Container>
      <Box
        sx={{
          position: 'relative',
          width: 748,
          height: 411,
          bgcolor: '#164773',
          borderRadius: 5,
        }}
      >
        <Typography
          variant="h2"
          sx={{
            position: 'absolute',
            top: 62,
            left: '50%',
            transform: 'translateX(-50%)',
            fontSize: 30,
            fontWeight: 700,
            lineHeight: '48px',
            color: '#F2F2F2',
          }}
        >
          ¡Califica la clase!
        </Typography>

        <Typography
          variant="body1"
          sx={{
            position: 'absolute',
            top: 125.29,
            left: '50%',
            transform: 'translateX(-50%)',
            fontSize: 15,
            fontWeight: 400,
            lineHeight: '21px',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          Califica tu experiencia en la clase dada por tu profesor
        </Typography>

        <Box
          sx={{
            position: 'absolute',
            top: 191,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 561.98,
            height: 108.89,
            bgcolor: '#FFFFFF',
            borderRadius: 50,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Rating
            name="stars"
            value={4}
            onChange={(event, newValue) => {
              console.log(newValue);
            }}
            sx={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'flex-start',
              gap: 10.38,
              marginLeft: "14%"
            }}
          >
            {[1, 2, 3, 4, 5].map((star, index) => (
              <RatingStar key={index} />
            ))}
          </Rating>
        </Box>

        <Button
          variant="contained"
          sx={{
            position: 'absolute',
            top: 24,
            right: 24,
            width: 35.69,
            height: 35.69,
            bgcolor: '#FFFFFF',
            borderRadius: 43.1277,
            border: '1px solid #FFFFFF',
          }}
        > X
          <Vector />
        </Button>
      </Box>
    </Container>
  );
};

export default CalificaLaClase;
