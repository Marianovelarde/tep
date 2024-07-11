import { Box, Stack, Typography } from '@mui/material'
import React from 'react'

const Page133 = () => {
    return (
        <Stack sx={{ width: '630px', height: '842px', border: 1, position: 'relative' }}>

            <Box sx={{ width: '243px', minHeight: '41px', bgcolor: '#D9E8FF', borderRadius: '20px', display: 'flex', alignItems: 'center', marginLeft: '35.87px', marginTop: '42px' }}>
                <Typography sx={{ fontSize: '20px', fontWeight: 700, lineHeight: '24.38px', marginLeft: '36px', height: '24px' }}>
                    3.- Grammar Plus
                </Typography>
            </Box>

            <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px', marginLeft: '27.87px', marginTop: '36px', height: '15px' }}>
                Demonstrative pronouns <b style={{ fontWeight: 600 }}>THIS, THESE, THAT, THOSE</b>
            </Typography>

            <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px', marginLeft: '27.87px', marginTop: '16px', height: '45px', width: '580px ' }}>
                "This," "that," "these," and "those" are demonstrative pronouns used to point out specific things or people. Their use depends on the number (singular or plural) and the distance (near or far) from the speaker.
            </Typography>

            <Box sx={{width:'582px',height:'143px',borderRadius:'15px',marginTop:'20px',bgcolor:'#FFE5E5',marginLeft:'21.87px',display:'flex',flexDirection:'column',justifyContent:'center',gap:'9px'}}>
                <Typography sx={{fontSize:'12px',fontWeight:600,lineHeight:'14.63px',marginLeft:'12px',width:'549px',height:'60px'}}>This<br/> Use: "This" is used for a singular object that is near the speaker.<br/><br/> Examples:</Typography>
                <Box sx={{marginLeft:'14px',width:'555px'}}>
                <Typography sx={{fontSize:'12px',fontWeight:400,lineHeight:'14.63px',textAlign:'justify'}}><b style={{fontWeight:600}}>1.</b> This coat is very warm. (Referring to a coat that is probably being worn or held by the  speaker) </Typography>
                <Typography sx={{fontSize:'12px',fontWeight:400,lineHeight:'14.63px',textAlign:'justify'}}><b style={{fontWeight:600}}>2.</b> Can you hand me this book on the desk? (The book is close to the speaker)</Typography>
                </Box>
            </Box>
            <Box sx={{width:'582px',height:'121px',borderRadius:'15px',marginTop:'11px',bgcolor:'#FFFDC5',marginLeft:'21.87px',display:'flex',flexDirection:'column',justifyContent:'center',gap:'9px'}}>
                <Typography sx={{fontSize:'12px',fontWeight:600,lineHeight:'14.63px',marginLeft:'12px',width:'549px',height:'60px'}}>That<br/> Use: "That" is used for a singular object that is far from the speaker.<br/><br/> Examples:</Typography>
                <Box sx={{marginLeft:'14px',width:'555px'}}>
                <Typography sx={{fontSize:'12px',fontWeight:400,lineHeight:'14.63px',textAlign:'justify'}}><b style={{fontWeight:600}}>1.</b> Can you see that bird on the rooftop? (The bird is at a distance from the speaker)</Typography>
                <Typography sx={{fontSize:'12px',fontWeight:400,lineHeight:'14.63px',textAlign:'justify'}}><b style={{fontWeight:600}}>2.</b> I used to drive that kind of car. (Pointing to a car that is far away or not presently near)</Typography>
                </Box>
            </Box>
            <Box sx={{width:'582px',height:'139px',borderRadius:'15px',marginTop:'11px',bgcolor:'#FFE5E5',marginLeft:'21.87px',display:'flex',flexDirection:'column',justifyContent:'center',gap:'9px'}}>
                <Typography sx={{fontSize:'12px',fontWeight:600,lineHeight:'14.63px',marginLeft:'12px',width:'549px',height:'60px'}}>These<br/> Use: "These" is used for multiple objects that are near the speaker. <br/><br/> Examples:</Typography>
                <Box sx={{marginLeft:'14px',width:'555px'}}>
                <Typography sx={{fontSize:'12px',fontWeight:400,lineHeight:'14.63px',textAlign:'justify'}}><b style={{fontWeight:600}}>1.</b> These cookies are delicious. (Referring to cookies that are close to the speaker, likely on the  same table)</Typography>
                <Typography sx={{fontSize:'12px',fontWeight:400,lineHeight:'14.63px',textAlign:'justify'}}><b style={{fontWeight:600}}>2.</b> These shoes are too tight on my feet. (Referring to shoes that the speaker is probably trying  on or holding</Typography>
                </Box>
            </Box>
            <Box sx={{width:'582px',height:'151px',borderRadius:'15px',marginTop:'11px',bgcolor:'#FFFDC5',marginLeft:'21.87px',display:'flex',flexDirection:'column',justifyContent:'center',gap:'9px'}}>
                <Typography sx={{fontSize:'12px',fontWeight:600,lineHeight:'14.63px',marginLeft:'12px',width:'549px',height:'60px'}}>Those<br/> Use: "Those" is used for multiple objects that are far from the speaker.<br/><br/> Examples:</Typography>
                <Box sx={{marginLeft:'14px',width:'555px'}}>
                <Typography sx={{fontSize:'12px',fontWeight:400,lineHeight:'14.63px',textAlign:'justify'}}><b style={{fontWeight:600}}>1.</b> Those mountains in the distance are breathtaking. (Referring to mountains that are far from the speaker)</Typography>
                <Typography sx={{fontSize:'12px',fontWeight:400,lineHeight:'14.63px',textAlign:'justify'}}><b style={{fontWeight:600}}>2.</b> Do you remember those days we spent at the lake? (Referring to days that are past, and thus 'distant' in time)</Typography>
                </Box>
            </Box>

            <Box sx={{ width: '100%', textAlign: 'center', position: 'absolute', bottom: '9px', height: '15px' }}>
                <Typography sx={{ fontSize: '12px', fontWeight: 600 }}>72</Typography>
            </Box>
        </Stack>
    )
}

export default Page133