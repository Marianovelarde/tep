import { Stack, Typography,Table, TableBody, TableCell, TableHead, TableRow } from '@mui/material'
import React from 'react'
import ImgFocopg8 from '../../../../assets/ImgLibro1/Unit1/ImgFocopg8.svg'

export default function Page8 (){


    const data = [
        { WH: 'Who', Verb: 'is', Subject: 'she', Function: 'Asking about a person', Examples: 'Who is she?' },
        { WH: 'Who', Verb: 'are', Subject: 'Your friends', Function: 'Asking about people', Examples: 'Who are your friends?' },
        { WH: 'What', Verb: 'is', Subject: 'this', Function: 'Asking about identity or description', Examples: 'What is this?' },
        { WH: 'What', Verb: 'are', Subject: 'those', Function: 'Asking about identity or description', Examples: 'What are those?' },
        { WH: 'Where', Verb: 'is', Subject: 'the library', Function: 'Asking about location or place', Examples: 'Where is the library?' },
        { WH: 'Where', Verb: 'are', Subject: 'my keys', Function: 'Asking about location or place', Examples: 'What are those?' },
        { WH: 'When', Verb: 'is', Subject: 'the meeting', Function: 'Asking about time (less common with "be")', Examples: 'When is the meeting?' },
        { WH: 'Why', Verb: 'are', Subject: 'you', Function: 'Asking about a reason (used with "be" for especific contexts)', Examples: 'Why are you sad?' },
        { WH: 'How', Verb: 'is', Subject: 'the weather', Function: 'Asking about the condition or state', Examples: 'How is the weather?' },
        { WH: 'How', Verb: 'are', Subject: 'you', Function: 'Asking about the condition or state', Examples: 'How are you?' },
      ];

      const texts =[
        {text:'The verb "be" changes form (am, is, are) depending on the subject and tense. '},
        {text:'In these questions, the subject comes after the verb "be".'},
        {text:'They are used to ask about personal details, locations, conditions, reasons, etc.'},
        
      ]

  return (
        <Stack sx={{ m: '35px auto', minWidth: '800px', border: '1px solid lightgray', p: '35px 35px 10px 35px',maxWidth:'1200px' }}>
              <Stack sx={{ bgcolor: '#D9E8FF', borderRadius: '50px', height: '50px', p: '10px' }}>
        <Typography sx={{ fontSize: '25px', m: '5px 40px', color: '#164773', fontWeight: 800 }}>2. WH Questions with the Verb "Be" </Typography>
      </Stack>
      <Stack sx={{m:'35px'}}>
        <Typography sx={{fontSize:'18px',fontWeight:500}} >
        When using WH questions with the verb "be," the structure usually involves placing the verb 
         "be" right after the WH word, followed by the subject. The main WH words    
          are Who, What,  Where, When, Why, and How.
        </Typography>
      </Stack>
      <Stack sx={{m:'15px 35px',border:'1px solid #164773',borderBottom:'none'}}>
         <Table>
      <TableHead>
        <TableRow>
          <TableCell align="center" sx={{bgcolor:'#164773',color:'white',fontSize:'20px',fontWeight:700}} >WH Word</TableCell>
          <TableCell align="center" sx={{bgcolor:'#164773',color:'white',fontSize:'20px',fontWeight:700}} >Verb "Be"</TableCell>
          <TableCell align="center" sx={{bgcolor:'#164773',color:'white',fontSize:'20px',fontWeight:700}} >Subject</TableCell>
          <TableCell align="center" sx={{bgcolor:'#164773',color:'white',fontSize:'20px',fontWeight:700}} >Function</TableCell>
          <TableCell align="center" sx={{bgcolor:'#164773',color:'white',fontSize:'20px',fontWeight:700}} >Examples</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {data.map((row) => (
          <TableRow key={row.WH}>
            <TableCell sx={{fontSize:'15px',fontWeight:600,borderRight:'1px solid #164773',borderBottom:'1px solid #164773'}}>{row.WH}</TableCell>
            <TableCell sx={{fontSize:'15px',fontWeight:600,borderRight:'1px solid #164773',borderBottom:'1px solid #164773'}}>{row.Verb}</TableCell>
            <TableCell sx={{fontSize:'15px',fontWeight:600,borderRight:'1px solid #164773',borderBottom:'1px solid #164773'}}>{row.Subject}</TableCell>
            <TableCell sx={{fontSize:'15px',fontWeight:600,borderRight:'1px solid #164773',borderBottom:'1px solid #164773'}}>{row.Function}</TableCell>
            <TableCell sx={{fontSize:'15px',fontWeight:600,borderBottom:'1px solid #164773'}}>{row.Examples}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
      </Stack>
      <Stack  sx={{bgcolor:'#D9E8FF',height:'190px',m:'10px 35px',borderRadius:'25px',p:'0px 25px'}}>
        <Stack sx={{display:'flex',flexDirection:'row',mt:-1}} >
        <Typography sx={{m:'auto 15px 5px 35px',fontSize:'20px',fontWeight:700}}>Total Tips: Questions</Typography>
        <img  src={ImgFocopg8} alt='foco' style={{width:'70px',marginTop:'-15px'}} />
        </Stack>
        <Stack>
            {texts.map(item => (
                <li style={{fontSize:'20px',margin:'3px 25px',fontFamily:'monserrat' }}> {item.text}</li>
            ))}
            <Typography sx={{m:'10px 25px', fontSize:'18px',fontWeight:500}} >Remember to use a question mark at the end of each question.</Typography>
        </Stack>
      </Stack>
      <Stack sx={{ bgcolor: '#D9E8FF', borderRadius: '50px', height: '50px', p: '10px',mt:'15px' }}>
        <Typography sx={{ fontSize: '25px', m: '5px 40px', color: '#164773', fontWeight: 800 }}>3.  SPEAKING PRACTICE:</Typography>
      </Stack>

      <Stack sx={{m:'35px 65px',fontWeight:600,fontSize:'20px',width:'410px'}} >
        <li>use wh questions with be to get to know  your teacher</li>
      </Stack>

      <Stack sx={{m:'10px auto'}} >
        <Typography sx={{fontWeight:700}} > 10 </Typography>
      </Stack>

    </Stack>
  )
}