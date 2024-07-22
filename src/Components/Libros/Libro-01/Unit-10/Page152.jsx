import { Box, Grid, Stack, TextField, Typography } from '@mui/material'

export default function Page152() {

  const texts = [
    { index: '1', text: 'House - Where people live.' },
    { index: '2', text: 'Room - Spaces in a house like a kitchen or bedroom.' },
    { index: '3', text: ' Big - Large size.' },
    { index: '4', text: ' Small - Not big.' },
    { index: '5', text: ' Cozy - Comfortable and warm. ' },
    { index: '6', text: 'Garden - Area with plants outside a house. ' },
    { index: '7', text: "Kitchen - Room where you cook. " },
    { index: '8', text: "Bedroom - Room where you sleep." },
    { index: '9', text: "Living room - Room where you sit and relax." },
    { index: '10', text: "Bathroom - Room with a toilet and shower." },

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

        width: "630px",
        height: "842px",
        border: "1px solid ",
      }}
    >
      <Stack sx={{ display: "flex", justifyContent: "center", alignItems: "center", mt: "40px", textAlign: "center" }}>
        <Typography sx={{ fontSize: '20PX', width: '300px', color: '#164773', fontWeight: 700 }} >REAL-LIFE ENGLISH DESCRIBING A HOUSE</Typography>
      </Stack>
      <Stack sx={{ ml: "32px", mt:"-10px" }}>
        <Stack
          sx={{
            bgcolor: "#D9E8FF",
            borderRadius: "50px",
            width: "550px",
            height: "41px",
            p: "6px",
            mt: '33px',

          }}
        >
          <Typography

            sx={{
              fontSize: "20px",
              m: "8px 36px 8px 18px",
              color: "#164773",
              fontWeight: 800,
              width: "450px"

            }}
          >
            1.- VOCABULARY TO DESCRIBE A HOUSE
          </Typography>
        </Stack>
        <Stack sx={{ height: '232px', bgcolor: '#FFEAA0', width: '513px', mt: '16px' }}>
          <Stack sx={{ ml: "18px", mt: "26px", width: '359px', height: "359px" }}>
            {texts.map((item) => (
              <Typography key={item.index} sx={{ fontWeight: 500, fontSize: '12px' }} ><strong>{item.index}.</strong>  {item.text}</Typography>
            ))}
          </Stack>
        </Stack>
        <Stack
          sx={{
            bgcolor: "#D9E8FF",
            borderRadius: "50px",
            width: "309px",
            height: "41px",
            p: "6px",
            mt: "30px",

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
            2.- USEFUL EXPRESSIONS
          </Typography>
        </Stack>

        <Stack sx={{ width: '359px', height: "81px", ml: '20px', mt: "-20px" }}>
          <Box my={4}>

            <Grid container spacing={1}>
              <Grid item xs={12}>
                <li style={{ fontWeight: 500, fontSize: "12px" }}>
                  " My house has ..."
                </li>
              </Grid>
              <Grid item xs={12}>
                <li style={{ fontWeight: 500, fontSize: "12px" }}>
                  "There are <TextField sx={{ bottom: "18px", width: '50px', mb: "-20px" }} variant="standard" /> rooms."
                </li>
              </Grid>
              <Grid item xs={12}>
                <li style={{ fontWeight: 500, fontSize: "12px" }}>
                  "I like my house because..."
                </li>
              </Grid>
              <Grid item xs={12}>
                <li style={{ fontWeight: 500, fontSize: "12px" }}>
                  "My favorite room is the <TextField sx={{ bottom: '18px', width: '50px', mb: "-20px" }} variant="standard" /> because..."
                </li>
              </Grid>
            </Grid>
          </Box>
        </Stack>

        <Stack
          sx={{
            bgcolor: "#D9E8FF",
            borderRadius: "50px",
            width: "309px",
            height: "41px",
            p: "6px",
            mt: "60px",

          }}
        >
          <Typography
            sx={{
              fontSize: "20px",
              ml: "22px",
              mt: "6px",
              color: "#164773",
              fontWeight: 800,
            }}
          >
            3.- CONVERSATION
          </Typography>
        </Stack>

        <Stack spacing={1} sx={{ height: "119px", width: "503px", ml: "20px", mt: "26px" }}>
          {dialogues.map((line, index) => (
            <Typography key={index} sx={{ fontWeight: 400, fontSize: "12px", lineHeight: "8px" }}>
              <strong>{line.person}:</strong> {line.text}
            </Typography>
          ))}
        </Stack>
        <Stack sx={{justifyContent:"center", alignItems:"center"}}>
          <Box
        sx={{
          textAlign: "center",
          position: "absolute",
          bottom: "148px",
          alignItems:"center",
          left:"539px"

        }}
          >
            <Typography sx={{ fontSize: "12px", fontWeight: 600 }}>106</Typography>
          </Box>
        </Stack>
      </Stack>

    </Stack>
  )
}