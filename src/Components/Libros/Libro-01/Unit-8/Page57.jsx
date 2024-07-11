import { Box, List, ListItem, ListItemText, Stack, Typography } from '@mui/material'
import React from 'react'
import imagen1 from '../../../../assets/imgBookPages/page57_1.png'
import imagen2 from '../../../../assets/imgBookPages/page57_2.png'
import imagen3 from '../../../../assets/imgBookPages/page57_3.png'

const Page57 = () => {
    return (
        <Stack sx={{ width: '630px', height: '842px', border: 1, position: 'relative', backgroundImage: `url(${imagen1})` }}>
            <Box sx={{ width: '589px', paddingLeft: '41px', paddingTop: '46px' }}>
                <Box sx={{ width: '497px', height: '41px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '20px', bgcolor: '#D9E8FF' }}>
                    <Typography sx={{ fontSize: '20px', fontWeight: 700, lineHeight: '24.38px', color: '#164773', width: '90%', alignItems: 'start' }}>8.- Reading Comprehension</Typography>
                </Box>
                <Box sx={{width:'566px',height:'379px',borderRadius:'10px',bgcolor:'#FFFFFF',display:'flex',justifyContent:'center',marginTop:'32px'}}>
                        <Box sx={{width:'487px',display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center',gap:'25px'}}>
                        <Typography sx={{fontSize:'12px',fontWeight:600,lineHeight:'14.63px'}}>The Story of a Young Artist</Typography>
                        <Typography sx={{fontSize:'12px',fontWeight:400,lineHeight:'14.63px'}}>Maria was born in a small coastal town in Spain. The colorful streets, lively markets, and sunny  beaches were part of her everyday life.</Typography>
                        <Typography sx={{fontSize:'12px',fontWeight:400,lineHeight:'14.63px'}}> She loved painting and often spent her afternoons by  the sea, capturing the beauty of her surroundings on canvas. Her friends and family admired  her talent.</Typography>
                        <Typography sx={{fontSize:'12px',fontWeight:400,lineHeight:'14.63px'}}>When Maria was ten, she won a local art competition, which encouraged her to pursue her  passion further. At school, her art teacher noticed her skills and provided extra lessons. She  experimented with different styles and materials, always eager to learn more.</Typography>
                        <Typography sx={{fontSize:'12px',fontWeight:400,lineHeight:'14.63px'}}>As a teenager, Maria had her first exhibition at a local gallery. It was a success, and she sold  several paintings. She decided to study fine arts in Madrid to develop her skills. Now, Maria  works as a professional artist and occasionally teaches art classes to children, inspiring the next  generation.</Typography>
                        </Box>
                </Box>
            </Box>
            <img style={{position:'absolute',bottom:0,left:0}} src={imagen2} alt="" />
            <img style={{position:'absolute',bottom:0,right:0}} src={imagen3} alt="" />
            <Box sx={{ width: '100%', textAlign: 'center', position: 'absolute', bottom: '9px', height: '15px' }}>
                <Typography sx={{ fontSize: '12px', fontWeight: 600 }}>91   </Typography>
            </Box>
        </Stack>
    )
}

export default Page57