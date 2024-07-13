import { Stack, Typography } from '@mui/material';
import React from 'react';
import ImgAv from '../../../../assets/ImgLibro1/Unit-9/ImgAv.png';
import ImgBus1 from '../../../../assets/ImgLibro1/Unit-9/ImgBus1.png';
import ImgBus2 from '../../../../assets/ImgLibro1/Unit-9/ImgBus2.png';

export default function Page58() {
  return (
    <Stack
      sx={{
        m: "20px auto",
        minWidth: "900px",
        border: "1px solid lightgray",
        p: "0px 0px 5px",
        maxWidth: "1400px",
        position: 'relative'
      }}
    >
      <Stack>
        <Stack sx={{ position: 'relative', display: 'inline-block' }}>
          <img src={ImgAv} alt="" style={{ width: '100%' }} />
          <Stack
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              bgcolor: "#D9E8FF",
              borderRadius: "0px 50px 50px 0px",
              width: "200px",
              height: "50px",
              p: "10px",
            }}
          >
            <Typography
              sx={{
                fontSize: "34px",
                color: "black",
                fontWeight: 700,
                fontStyle: 'italic',
                m:'auto'
              }}
            >
              Unit 9:
            </Typography>
          </Stack>
        </Stack>
          <Stack
            sx={{
              position: 'absolute',
              top: '30%',
              left: '50%',
              transform: 'translateX(-50%)',
              bgcolor: "#D9E8FF",
              borderRadius: "50px",
              width: "80%",
              height: "50px",
              p: "10px",
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Typography
              sx={{
                fontSize: "35px",
                color: "black",
                fontWeight: 700,
                fontStyle:'italic'
                
              }}
            >
              Exploring the world
            </Typography>
          </Stack>
          <Stack
            sx={{
              position: 'absolute',
              top: '45%',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '70%',
              bgcolor: 'white',
              p: '20px',
              borderRadius: '20px',
              textAlign: 'center',
            }}
          >
            <Typography sx={{ fontWeight: 500, fontSize: '18px',mt:'-50px' }}>
              Transportation is very important in our lives. It helps us go to different places like school, work, or the store. We can walk, ride a bike, drive a car, or take a bus or train. It makes life easier because we can move faster and go far away. Transportation also helps bring food and things we buy to the stores. It is a big part of how we live every day.
            </Typography>
          </Stack>
            <Stack sx={{ position: 'relative', display: 'inline-block',m:'250px 0px 0px',p:'20px 0px 0px' }}>
              <Stack sx={{ position: 'relative', overflow: 'hidden' }}>
                <img src={ImgBus1} alt="" style={{ width: '100%', marginTop: '-3px',height:'400px' }} />
                <img src={ImgBus2} alt="" style={{ width: '600px', position: 'absolute', bottom: '0', transform: 'translateX(50%)',height:'400px' }} />
              </Stack>
          <Stack
            sx={{
              position: 'absolute',
              bottom: 10,
              left: '50%',
              transform: 'translateX(-50%)',
              borderRadius: "20px",
              p: "5px 10px",
            }}
          >
            <Typography sx={{ fontWeight: 700, fontSize: '20px', color: "black" }}>
              94
            </Typography>
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
}