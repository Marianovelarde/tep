import { Stack, Typography } from '@mui/material';
import React from 'react';
import ImgPeople from '../../../../assets/ImgLibro1/Unit-10/ImgPeople.png';
import Img1 from '../../../../assets/ImgLibro1/Unit-10/Img1.png';

export default function Page62() {
  return (
    <Stack
      sx={{
        m: "20px auto",
        minWidth: "900px",
        border: "1px solid lightgray",
        p: "0px 0px 5px",
        maxWidth: "1400px",
      }}
    >
      <Stack>
        <Stack sx={{ position: 'relative', display: 'inline-block' }}>
          <img src={ImgPeople} alt="" style={{ width: '100%' }} />
          <Stack
            sx={{
              position: 'absolute',
              top: 0,
              bgcolor: "#D9E8FF",
              borderRadius: "0px 50px 50px 0px",
              width: "280px",
              height: "50px",
              p: "10px",
            }}
          >
            <Typography
              sx={{
                fontSize: "36px",
                m: "auto",
                color: "BLACK",
                fontWeight: 800,
              }}
            >
              UNIT 10:
            </Typography>
          </Stack>
        </Stack>
        <Stack sx={{ position: 'relative', display: 'inline-block' }}>
          <img src={Img1} alt="" style={{ width: '100%', marginTop: '-5px' }} />
          <Stack
            sx={{
              position: 'absolute',
              top: 0,
              bgcolor: "#D9E8FF",
              borderRadius: "50px",
              width: "700px",
              height: "50px",
              p: "10px",
              m: '-35px 100px',
            }}
          >
            <Typography
              sx={{
                fontSize: "40px",
                m: "auto",
                color: "black",
                fontWeight: 700,
                
              }}
            >
              HOME
            </Typography>
            <Stack sx={{ width: '570px', m: '80px auto' }}>
              <Typography sx={{ fontWeight: 400, fontSize: '18px' }}>
                In our lives, our house is very special, just like a temple.
                A temple is a place where we feel peaceful and happy. In the same way, our house gives us comfort and joy. It is where we live with our family, share meals, and make memories.
                So, our house is like our temple, a place full of love and peace.
              </Typography>
            </Stack>
          </Stack>
          <Stack
            sx={{
              position: 'absolute',
              bottom: 0,
              left: '50%',
              transform: 'translateX(-50%)',
              
              borderRadius: "20px",
              p: "5px 10px",
              mb: "10px", 
            }}
          >
            <Typography sx={{ fontWeight: 700, fontSize: '20px', color: "black" }}>
              100
            </Typography>
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
}