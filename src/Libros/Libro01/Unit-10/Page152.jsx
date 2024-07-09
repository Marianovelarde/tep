import { Box, Container, Grid, Stack, TextField, Typography } from '@mui/material'
import React from 'react'

export default function Page152  () {

    const texts = [
        {index:'1',text:'House - Where people live.'},
        {index:'2',text:'Room - Spaces in a house like a kitchen or bedroom.'},
        {index:'3',text:' Big - Large size.'},
        {index:'4',text:' Small - Not big.'},
        {index:'5',text:' Cozy - Comfortable and warm. '},
        {index:'6',text:'Garden - Area with plants outside a house. '},
        {index:'7',text:"Kitchen - Room where you cook. "},
        {index:'8',text:"Bedroom - Room where you sleep."},
        {index:'9',text:"Living room - Room where you sit and relax."},
        {index:'10',text:"Bathroom - Room with a toilet and shower."},
    
    ]
    const dialogues = [
        { person: 'Person 1', text: 'Do you like your house?' },
        { person: 'Person 2', text: 'Yes, I do. My house is cozy and small.' },
        { person: 'Person 1', text: 'How many rooms do you have?' },
        { person: 'Person 2', text: 'We have a kitchen, a living room, two bedrooms, and a bathroom.' },
        { person: 'Person 1', text: 'Wow! Which room do you like the most?' },
        { person: 'Person 2', text: 'I love the kitchen because I enjoy cooking.' },
      ];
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
    <Stack sx={{m:'0px auto'}}>
        <Typography sx={{fontSize:'20PX',width:'300px',color:'#164773',fontWeight:700}} >REAL-LIFE ENGLISH DESCRIBING A HOUSE</Typography>
    </Stack>
    <Stack
        sx={{
          bgcolor: "#D9E8FF",
          borderRadius: "50px",
          width: "650px",
          height: "50px",
          p: "10px",
          m:'25px 55px'
        }}
      >
        <Typography

          sx={{
            fontSize: "25px",
            m: "auto 40px",
            color: "#164773",
            fontWeight: 800,
          }}
        >
         1.- VOCABULARY TO DESCRIBE A HOUSE
        </Typography>
      </Stack>
      <Stack sx={{height:'400px',bgcolor:'#FFEAA0',width:'700px',m:'10px 60px'}}>
      <Stack  sx={{m:'20px auto',width:'90%'}}>
        {texts.map((item)=>(
            <Typography key={item.index} sx={{fontWeight:500,mt:'10px',fontSize:'16px'}} ><strong>{ item.index}.</strong>  {item.text}</Typography>
        ))}
      </Stack>
      </Stack>
      <Stack
        sx={{
          bgcolor: "#D9E8FF",
          borderRadius: "50px",
          width: "450px",
          height: "50px",
          p: "10px",
          m:'25px 55px'
        }}
      >
        <Typography

          sx={{
            fontSize: "25px",
            m: "auto 40px",
            color: "#164773",
            fontWeight: 800,
          }}
        >
         2.- USEFUL EXPRESSIONS
        </Typography>
      </Stack>


      <Stack sx={{width:'500px',m:'0px 80px'}}>
      <Box my={4}>
        
        <Grid container spacing={1}>
          <Grid item xs={12}>
            <Typography sx={{fontWeight:500,lineHeight:'30px'}}>
             <strong>1.</strong>" My house has ..." 
            </Typography>
          </Grid>
          <Grid item xs={12}>
            <Typography sx={{fontWeight:500,lineHeight:'30px'}}>
            <strong>2.</strong> "There are <TextField sx={{ mt:'-3px', width:'50px'}} variant="standard"  /> rooms."
            </Typography>
          </Grid>
          <Grid item xs={12}>
            <Typography sx={{fontWeight:500,lineHeight:'40px'}}>
            <strong>3.</strong> "I like my house because..." 
            </Typography>
          </Grid>
          <Grid item xs={12}>
            <Typography sx={{fontWeight:500,lineHeight:'40px'}}>
            <strong>4.</strong> "My favorite room is the <TextField sx={{ mt:'-3px', width:'50px'}} variant="standard"  /> because..." 
            </Typography>
          </Grid>
           </Grid>
      </Box>
    </Stack>
    <Stack
        sx={{
          bgcolor: "#D9E8FF",
          borderRadius: "50px",
          width: "450px",
          height: "50px",
          p: "10px",
          m:'25px 55px'
        }}
      >
        <Typography

          sx={{
            fontSize: "25px",
            m: "auto 40px",
            color: "#164773",
            fontWeight: 800,
          }}
        >
         3.- CONVERSATION
        </Typography>
      </Stack>
      <Stack spacing={1} sx={{m:'15px 70px'}}>
          {dialogues.map((line, index) => (
            <Typography key={index} sx={{fontWeight:400}}>
              <strong>{line.person}:</strong> {line.text}
            </Typography>
          ))}
        </Stack>
        <Stack sx={{m:'50px auto 10px'}}>
            <Typography sx={{fontWeight:700}} >106</Typography>
        </Stack>

  </Stack>
  )
}
