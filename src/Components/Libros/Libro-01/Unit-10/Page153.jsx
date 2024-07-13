import { Stack, Typography } from '@mui/material'
import React from 'react'
import ImgHouse from '../../../../assets/ImgLibro1/Unit-10/ImgHouse.png'
import ImgLiving1 from '../../../../assets/ImgLibro1/Unit-10/ImgLiving1.png'
import ImgCocina from '../../../../assets/ImgLibro1/Unit-10/ImgCocina.png'



export default function Page153 () {

 const house = [
    '• How big is it?',
    '• How many rooms does it have?',
    '• What is in the garden?',
    '• Why do you like it?'

 ]

 const bedroom = [
    '• What color are the walls?',
    '• What furniture do you have?',
'• What do you like about your bedroom?'
 ]

  return (
    <Stack
    sx={{
      m: "20px auto",
      minWidth: "900px",
      border: "1px solid lightgray",
      p: "35px 0px 5px",
      maxWidth:  "1400px",
    }}
  >
        <Stack sx={{m:'auto 0px'}} >
        </Stack>
  
      <Stack
        sx={{
          bgcolor: "#D9E8FF",
          borderRadius: "50px",
          width: "400px",
          height: "50px",
          p: "10px",
          m:'0px 20px'
        }}
      >
        <Typography

          sx={{
            fontSize: "20px",
            m: "auto",
            color: "#164773",
            fontWeight: 800,
          }}
        >
         4.- SPEAKING EXERCISE
        </Typography>
      </Stack>
      <Stack  sx={{bgcolor:'#FFEAB5',m:'35px',height:'250px',p:'10px'}}>
        <Typography sx={{m:'50px 0px 0px 40px'}} >
       1. Describe Your Dream House:</Typography>
       {
        house.map((item, index) => 
            <Typography key={index} sx={{fontWeight:'500',m:'10px 0px 0px 40px'}}> {item}</Typography>
        )}
      </Stack>

      <Stack  sx={{bgcolor:'#FFEAB5',m:'15px 35px',height:'250px',p:'10px'}}>
        <Typography sx={{m:'50px 0px 0px 40px'}} >
        2.
        Describe Your Bedroom:</Typography>
       {
        bedroom.map((item, index) => 
            <Typography key={index} sx={{fontWeight:'500',m:'10px 0px 0px 40px'}}> {item}</Typography>
        )}
      </Stack>

      <Stack sx={{display:'flex',flexDirection:'row',margin:'35px 0px 0px',justifyContent:'space-around',position:'relative'}}>
        <img  src={ImgCocina} alt='imagen' style={{width:'300px' ,marginRight:'25px',marginTop:'40px',height:'430px'}}  />
        <img  src={ImgLiving1} alt='imagen' style={{width:'300px',marginTop:'35px',height:'440px' }}  />
        <img  src={ImgHouse} alt='imagen' style={{width:'300px',height:'500px',marginTop:'-30px',marginLeft:'-55px' }}  />
        <Stack sx={{position:'absolute',m:'0px auto',bottom:15}}>
            <Typography sx={{fontWeight:700}}>107</Typography>
        </Stack>
        </Stack>
      </Stack>
  )
}