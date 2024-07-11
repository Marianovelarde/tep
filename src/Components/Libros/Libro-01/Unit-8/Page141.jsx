import { Box, List, ListItem, ListItemText, Stack, Typography } from '@mui/material'
import React from 'react'
import imagen1 from '../../../../assets/imgBookPages/page57_1.png'

const Page141 = () => {
    return (
        <Stack sx={{ width: '630px', height: '842px', border: 1, position: 'relative' }}>
            <Box sx={{ width: '589px', height: '100%', paddingLeft: '41px', paddingTop: '31px',display:'flex',flexDirection:'column',gap:'30px' }}>
                <Box sx={{ width: '316px', height: '41px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '20px', bgcolor: '#D9E8FF' }}>
                    <Typography sx={{ fontSize: '20px', fontWeight: 700, lineHeight: '24.38px', color: '#164773', alignItems: 'start' }}>2.- Useful Expressions</Typography>
                </Box> 
                <Box sx={{width:'544px',height:'194px',borderRadius:'10px',bgcolor:'#D9E8FF',display:'flex',alignItems:'center',justifyContent:'center'}}> 
                   <Box sx={{width:'491px',height:'177px',display:'flex',flexDirection:'column',justifyContent:'space-between'}}>
                   <Typography sx={{fontSize:'12px',fontWeight:700,lineHeight:'14.63px'}}>• Could you recommend a good place to visit here?</Typography>
                    <Typography sx={{fontSize:'12px',fontWeight:700,lineHeight:'14.63px'}}>• Where can I find the best local food?</Typography>
                    <Typography sx={{fontSize:'12px',fontWeight:700,lineHeight:'14.63px'}}>• I’d like to make a reservation for two, please.</Typography>
                    <Typography sx={{fontSize:'12px',fontWeight:700,lineHeight:'14.63px'}}>• How much does it cost to travel to...?</Typography>
                    <Typography sx={{fontSize:'12px',fontWeight:700,lineHeight:'14.63px'}}>• Is there a discount for children/elderly/students?</Typography>
                    <Typography sx={{fontSize:'12px',fontWeight:700,lineHeight:'14.63px'}}>• Can I have a window seat, please?</Typography>
                    <Typography sx={{fontSize:'12px',fontWeight:700,lineHeight:'14.63px'}}>• What time is check-out? </Typography>
                    <Typography sx={{fontSize:'12px',fontWeight:700,lineHeight:'14.63px'}}>• Could you call me a taxi, please?</Typography>
                    <Typography sx={{fontSize:'12px',fontWeight:700,lineHeight:'14.63px'}}>• Do I need to pay extra for...?</Typography>
                    <Typography sx={{fontSize:'12px',fontWeight:700,lineHeight:'14.63px'}}>• Where is the nearest tourist information center?</Typography>
                   </Box>
                </Box>
                <Box sx={{ width: '316px', height: '41px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '20px', bgcolor: '#D9E8FF' }}>
                    <Typography sx={{ fontSize: '20px', fontWeight: 700, lineHeight: '24.38px', color: '#164773', alignItems: 'start' }}>3.- Conversation</Typography>
                </Box> 
                <Box sx={{width:'530px',height:'168px',display:'flex',flexDirection:'column',justifyContent:'space-between',paddingLeft:'28px'}}>
                    <Typography sx={{fontSize:'12px',fontWeight:400, lineHeight: '14.63px'}}>
                        <b>Guest:</b> Hi, I'd like to check in, please. The name's Jordan Smith. 
                    </Typography>
                    <Typography sx={{fontSize:'12px',fontWeight:400, lineHeight: '14.63px'}}>
                        <b>Receptionist:</b> Welcome, Mr. Smith! Let me find your reservation. Ah, here it is. You've booked a  double room for three nights, is that correct? 
                    </Typography>
                    <Typography sx={{fontSize:'12px',fontWeight:400, lineHeight: '14.63px'}}>
                        <b>Guest:</b> Yes, that's right. 
                    </Typography>
                    <Typography sx={{fontSize:'12px',fontWeight:400, lineHeight: '14.63px'}}>
                        <b>Receptionist:</b> Great! Your room is ready. Here's your key card. Breakfast is from 7 to 10 am in  the dining room on the ground floor. Do you need help with your luggage? 
                    </Typography>
                    <Typography sx={{fontSize:'12px',fontWeight:400, lineHeight: '14.63px'}}>
                        <b>Guest:</b> No, I'm fine, thank you. Could you recommend a nice place to eat around here? 
                    </Typography>
                    <Typography sx={{fontSize:'12px',fontWeight:400, lineHeight: '14.63px'}}>
                        <b>Receptionist:</b> Of course! There's a lovely local restaurant just down the street. They serve the  best seafood in town. 
                    </Typography>
                    <Typography sx={{fontSize:'12px',fontWeight:400, lineHeight: '14.63px'}}>
                        <b>Guest:</b> Sounds perfect! Thank you. 
                    </Typography>
                </Box>
                <Box sx={{ width: '316px', height: '41px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '20px', bgcolor: '#D9E8FF' }}>
                    <Typography sx={{ fontSize: '20px', fontWeight: 700, lineHeight: '24.38px', color: '#164773', alignItems: 'start' }}>4.- Speaking Practice</Typography>
                </Box> 
                <Box sx={{width:'486px',height:'120px',display:'flex',flexDirection:'column',justifyContent:'space-between',paddingLeft:'27px'}}>
                    <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px'}}>
                        <b>Task:</b> With a partner, practice planning a vacation. One person will act as the traveler and the  other as a travel agent or local guide. Discuss the following:
                    </Typography>
                    <Box sx={{height:'70px',display:'flex',flexDirection:'column',justifyContent:'space-between'}}>
                        <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px'}}>• Choosing a destination</Typography>
                        <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px'}}>• Booking flights and accommodation</Typography>
                        <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px'}}>• Planning activities and sightseeing tours </Typography>
                        <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px'}}>• Asking about local cuisine and must-try dishes </Typography>

                    </Box>
                </Box> 
            </Box>
            <Box sx={{ width: '100%', textAlign: 'center', position: 'absolute', bottom: '9px', height: '15px' }}>
                <Typography sx={{ fontSize: '12px', fontWeight: 600 }}>93</Typography>
            </Box>
        </Stack>
    )
}

export default Page141