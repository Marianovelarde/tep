import { Grid, Stack, Table, TableBody, TableCell, TableHead, TableRow, Typography, useMediaQuery, useTheme } from '@mui/material';
import React from 'react';
import ImgLibros from '../../../../assets/ImgLibro1/Unit-2/ImgLibrosPage11.png';
import ImgGift from '../../../../assets/ImgLibro1/Unit-2/ImgGiftPage11.png';

export default function Page11() {
  const theme = useTheme();
  const xs = useMediaQuery(theme.breakpoints.down('sm'));
  const md = useMediaQuery(theme.breakpoints.down('md'));

  const data = [
    { category: 'Subject', rules: 'Pronouns', pronoun: 'I, you, he, she, it, we, they', usage: 'Used as the subject of a verb', example: 'She is my sister' },
    { category: 'Object', rules: 'Pronouns', pronoun: 'me, you, him, her, it, us, them', usage: 'Used as the object of a verb or preposition', example: 'The teacher called me' },
    { category: 'Possessive', rules: 'Adjective', pronoun: 'my, your, his, her, its, our, their', usage: 'Used with a noun to show ownership or relationship', example: 'This is her book' },
    { category: 'Usage', rules: 'Rules', pronoun: '', usage: 'Personal pronouns avoid repeating the noun', example: 'John is late because he missed the bus' },
    { category: 'Usage', rules: 'Rules', pronoun: '', usage: 'Possessive adjectives modify a noun by showing ownership or relation', example: 'This is my coat' },
  ];

  return (
    <Stack sx={{ width: '100%', m: '35px auto', minWidth: xs ? '100%' : '700px', border: '1px solid lightgray', p: '35px 10px', maxWidth: '1200px' }}>
      <Stack sx={{ background: 'linear-gradient(to left ,#FFFFFF, #E8E8EA, #AEAEC1)', height: '180px' }}>
        <Typography sx={{ m: '30px', fontSize: xs ? '16px' : '20px', fontWeight: '700' }}>Overview:</Typography>
        <Typography sx={{ m: '0px 20px', fontWeight: '400', fontSize: xs ? '14px' : '18px' }}>
          Personal pronouns and possessive adjectives are fundamental components in English grammar,
          used to indicate ownership and to replace nouns to avoid repetition.
        </Typography>
      </Stack>

      <Stack sx={{ border: '1px solid #164773', m: '45px 5px', borderBottom: 'none', overflowX: 'auto' }}>
        <Grid container sx={{ borderBottom: '1px solid #164773' }}>
          <Grid item xs={3} sx={{ bgcolor: '#164773', color: 'white',  fontWeight: 600, p: 1, borderRight: '1px solid #164773' }}><Typography sx={{fontSize: xs ? '10px' : '18px'}}>Category</Typography></Grid>
          <Grid item xs={3} sx={{ bgcolor: '#164773', color: 'white',  fontWeight: 600, p: 1, borderRight: '1px solid #164773' }}><Typography sx={{fontSize: xs ? '10px' : '18px'}} >Pronouns/Adjectives</Typography></Grid>
          <Grid item xs={3} sx={{ bgcolor: '#164773', color: 'white',  fontWeight: 600, p: 1, borderRight: '1px solid #164773' }}><Typography sx={{fontSize: xs ? '10px' : '18px'}} >Usage</Typography></Grid>
          <Grid item xs={3} sx={{ bgcolor: '#164773', color: 'white',  fontWeight: 600, p: 1 }}> <Typography sx={{fontSize: xs ? '10px' : '18px'}}>Example</Typography></Grid>
        </Grid>
        {data.map((row, index) => (
          <Grid container key={index} sx={{ borderBottom: '1px solid #164773' }}>
            <Grid item xs={3} sx={{ fontWeight: 400,  p: 1, borderRight: '1px solid #164773' }}>
              <Typography sx={{fontSize: xs ? '10px' : '18px' }}>{row.category}</Typography>
              {row.rules}
            </Grid>
            <Grid item xs={3} sx={{ fontWeight: 400,  p: 1, borderRight: '1px solid #164773' }}><Typography sx={{fontSize: xs ? '10px' : '18px'}} >{row.pronoun}</Typography></Grid>
            <Grid item xs={3} sx={{ fontWeight: 400,  p: 1, borderRight: '1px solid #164773' }}><Typography sx={{fontSize: xs ? '10px' : '18px'}}>{row.usage}</Typography></Grid>
            <Grid item xs={3} sx={{ fontWeight: 400,  p: 1 }}><Typography sx={{fontSize: xs ? '10px' : '18px'}}>{row.example}</Typography></Grid>
          </Grid>
        ))}
      </Stack>

      <Stack sx={{ display: 'flex', flexDirection: xs ? 'column' : 'row', alignItems: xs ? 'center' : 'flex-start' }}>
        <Stack sx={{ m: '0px auto', width: xs ? '100%' : 'auto', alignItems: xs ? 'center' : 'flex-start' }}>
          <Stack sx={{ background: 'linear-gradient(to left ,#FFFFFF, #E8E8EA, #AEAEC1)', height: '50px', width: xs ? '100%' : '550px' }}>
            <Typography sx={{ m: 'auto 25px', fontWeight: 700, fontSize: xs ? '16px' : '20px' }}>Common Mistakes:</Typography>
          </Stack>
          <Stack sx={{ m: '25px 0px' }}>
            <Typography style={{ fontSize: xs ? '16px' : '20px', width: xs ? '100%' : '400px', fontWeight: 500 }}>• Confusing personal pronouns with possessive adjectives.</Typography>
          </Stack>
          <Stack
            sx={{
              border: '3px solid red',
              height: '70px',
              justifyContent: 'center',
              borderRadius: '50px',
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              px: 2,
              width: xs ? '100%' : '400px'
            }}
          >
            <Typography sx={{ fontWeight: 'bold', color: 'red', mr: 1, fontSize: xs ? '16px' : '20px' }}>Incorrect:</Typography>
            <Typography sx={{ color: 'black', fontSize: xs ? '16px' : '20px', fontWeight: 500 }}>This is him book.</Typography>
          </Stack>
          
          <Stack
            sx={{
              border: '3px solid #00C938',
              height: '70px',
              justifyContent: 'center',
              borderRadius: '50px',
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              px: 2,
              mt: '35px',
              width: xs ? '100%' : '400px'
            }}
          >
            <Typography sx={{ fontWeight: 'bold', color: '#00C938', mr: 1, fontSize: xs ? '16px' : '20px' }}>Correct:</Typography>
            <Typography sx={{ color: 'black', fontSize: xs ? '16px' : '20px', fontWeight: 500 }}>This is his book.</Typography>
          </Stack>
          
          <Typography sx={{ m: '35px 20px', fontSize: xs ? '16px' : '20px', fontWeight: 500, width: xs ? '100%' : '350px' }}>
            • Using a subject pronoun instead of an object pronoun.
          </Typography>
          
          <Stack
            sx={{
              border: '3px solid red',
              height: '70px',
              justifyContent: 'center',
              borderRadius: '50px',
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              px: 2,
              width: xs ? '100%' : '400px'
            }}
          >
            <Typography sx={{ fontWeight: 'bold', color: 'red', mr: 1, fontSize: xs ? '16px' : '20px' }}>Incorrect:</Typography>
            <Typography sx={{ color: 'black', fontSize: xs ? '16px' : '20px', fontWeight: 500 }}>The gift is for I.</Typography>
          </Stack>
        </Stack>
        
        <Stack sx={{ m: '0px auto', alignItems: xs ? 'center' : 'flex-start', mt: xs ? '35px' : '0' }}>
          <img src={ImgLibros} alt='imgLibros' style={{ width: xs ? '90%' : '480px', margin: xs ? '0' : '0px 0px 0px 35px' }} />
          <img src={ImgGift} alt='ImgRegalo' style={{ width: xs ? '90%' : '480px', margin: xs ? '35px 0' : '35px 35px' }} />
        </Stack>
      </Stack>
    </Stack>
  );
}