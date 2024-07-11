import { Box, List, ListItem, ListItemText, Stack, Typography } from '@mui/material'
import React from 'react'
import imagen1 from '../../../../assets/imgBookPages/page54_1.png'
import imagen2 from '../../../../assets/imgBookPages/page54_2.png'
import imagen3 from '../../../../assets/imgBookPages/page54_3.png'

const Page54 = () => {
    return (
        <Stack sx={{ width: '630px', height: '842px', border: 1, position: 'relative' }}>
            <Box sx={{ width: '100%', height: '100%', paddingTop: '34px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <List sx={{ width: '538px', height: '240px', padding: 0, border: '1px solid #828282' }}>
                    <ListItem sx={{ width: '100%', height: '40px', padding: 0, borderBottom: '1px solid #828282' }}>
                        <ListItemText sx={{ width: '155px', height: '100%', padding: '0px 0px 0px 7px', borderRight: '1px solid #8988AA', display: 'flex', alignItems: 'center' }}><Typography sx={{ fontSize: '12px', fontWeight: 700, lineHeight: '18px', fontFamily: 'Inter' }}>At [time]</Typography></ListItemText>
                        <ListItemText sx={{ width: '173px', height: '100%', padding: '0px 0px 0px 7px', borderRight: '1px solid #8988AA', display: 'flex', alignItems: 'center' }}><Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '18px', fontFamily: 'Inter' }}>The show started at 9 PM.</Typography></ListItemText>
                        <ListItemText sx={{ width: '210px', height: '100%', padding: '0px 0px 0px 7px', display: 'flex', alignItems: 'center' }}><Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '18px', fontFamily: 'Inter' }}>Refers to a specific time<br /> of the day.</Typography></ListItemText>
                    </ListItem>
                    <ListItem sx={{ width: '100%', height: '40px', padding: 0, borderBottom: '1px solid #828282' }}>
                        <ListItemText sx={{ width: '155px', height: '100%', padding: '0px 0px 0px 7px', borderRight: '1px solid #8988AA', display: 'flex', alignItems: 'center' }}><Typography sx={{ fontSize: '12px', fontWeight: 700, lineHeight: '18px', fontFamily: 'Inter' }}></Typography></ListItemText>
                        <ListItemText sx={{ width: '173px', height: '100%', padding: '0px 0px 0px 7px', borderRight: '1px solid #8988AA', display: 'flex', alignItems: 'center' }}><Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '18px', fontFamily: 'Inter' }}>He called me at noon.</Typography></ListItemText>
                        <ListItemText sx={{ width: '210px', height: '100%', padding: '0px 0px 0px 7px', display: 'flex', alignItems: 'center' }}><Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '18px', fontFamily: 'Inter' }}></Typography></ListItemText>
                    </ListItem>
                    <ListItem sx={{ width: '100%', height: '40px', padding: 0, borderBottom: '1px solid #828282' }}>
                        <ListItemText sx={{ width: '155px', height: '100%', padding: '0px 0px 0px 7px', borderRight: '1px solid #8988AA', display: 'flex', alignItems: 'center' }}><Typography sx={{ fontSize: '12px', fontWeight: 700, lineHeight: '18px', fontFamily: 'Inter' }}>During [event/season]</Typography></ListItemText>
                        <ListItemText sx={{ width: '173px', height: '100%', padding: '0px 0px 0px 7px', borderRight: '1px solid #8988AA', display: 'flex', alignItems: 'center' }}><Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '18px', fontFamily: 'Inter' }}>During the holidays, we visited our grandparents.</Typography></ListItemText>
                        <ListItemText sx={{ width: '210px', height: '100%', padding: '0px 0px 0px 7px', display: 'flex', alignItems: 'center' }}><Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '18px', fontFamily: 'Inter' }}>Describes an activity that occurred over a period or event.</Typography></ListItemText>
                    </ListItem>
                    <ListItem sx={{ width: '100%', height: '40px', padding: 0, borderBottom: '1px solid #828282' }}>
                        <ListItemText sx={{ width: '155px', height: '100%', padding: '0px 0px 0px 7px', borderRight: '1px solid #8988AA', display: 'flex', alignItems: 'center' }}><Typography sx={{ fontSize: '12px', fontWeight: 700, lineHeight: '18px', fontFamily: 'Inter' }}></Typography></ListItemText>
                        <ListItemText sx={{ width: '173px', height: '100%', padding: '0px 0px 0px 7px', borderRight: '1px solid #8988AA', display: 'flex', alignItems: 'center' }}><Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '18px', fontFamily: 'Inter' }}>He learned to play guitar during the summer.</Typography></ListItemText>
                        <ListItemText sx={{ width: '210px', height: '100%', padding: '0px 0px 0px 7px', display: 'flex', alignItems: 'center' }}><Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '18px', fontFamily: 'Inter' }}></Typography></ListItemText>
                    </ListItem>
                    <ListItem sx={{ width: '100%', height: '40px', padding: 0, borderBottom: '1px solid #828282' }}>
                        <ListItemText sx={{ width: '155px', height: '100%', padding: '0px 0px 0px 7px', borderRight: '1px solid #8988AA', display: 'flex', alignItems: 'center' }}><Typography sx={{ fontSize: '12px', fontWeight: 700, lineHeight: '18px', fontFamily: 'Inter' }}>When I was [age]</Typography></ListItemText>
                        <ListItemText sx={{ width: '173px', height: '100%', padding: '0px 0px 0px 7px', borderRight: '1px solid #8988AA', display: 'flex', alignItems: 'center' }}><Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '18px', fontFamily: 'Inter' }}>When I was five, I learned <br />to swim.</Typography></ListItemText>
                        <ListItemText sx={{ width: '210px', height: '100%', padding: '0px 0px 0px 7px', display: 'flex', alignItems: 'center' }}><Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '18px', fontFamily: 'Inter' }}>Used to talk about events that happened at a specific age.</Typography></ListItemText>
                    </ListItem>
                    <ListItem sx={{ width: '100%', height: '40px', padding: 0 }}>
                        <ListItemText sx={{ width: '155px', height: '100%', padding: '0px 0px 0px 7px', borderRight: '1px solid #8988AA', display: 'flex', alignItems: 'center' }}><Typography sx={{ fontSize: '12px', fontWeight: 700, lineHeight: '18px', fontFamily: 'Inter' }}></Typography></ListItemText>
                        <ListItemText sx={{ width: '173px', height: '100%', padding: '0px 0px 0px 7px', borderRight: '1px solid #8988AA', display: 'flex', alignItems: 'center' }}><Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '18px', fontFamily: 'Inter' }}>When I was in high school,<br /> I played basketball.</Typography></ListItemText>
                        <ListItemText sx={{ width: '210px', height: '100%', padding: '0px 0px 0px 7px', display: 'flex', alignItems: 'center' }}><Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '18px', fontFamily: 'Inter' }}></Typography></ListItemText>
                    </ListItem>
                </List>
                <Box sx={{ width: '542px', height: '354px', borderRadius: '20px', bgcolor: '#D9E8FF', marginTop: '38px', position: 'relative', zIndex: 1 }}>

                    <Box sx={{ width: '100%', height: '100%',paddingLeft:'38px',display:'flex',flexDirection:'column',gap:'10px' }}>
                        <Box sx={{ display: 'flex', alignItems: 'end',height:'38px' }}>
                            <Typography>Total Tip:</Typography>
                            <img style={{ width: '38px', height: '38px' }} src={imagen3} alt="" />
                        </Box>
                        <Box sx={{ width: '495px', height: '279px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                            <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px' }}>1. Learn Common Time Expressions: Get familiar with expressions such as "yesterday," "last week," "in 1999," and "two days ago" to indicate when something happened.</Typography>
                            <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px' }}>2. Place Time Expressions Correctly: Usually at the beginning or end of a sentence, e.g., "Yesterday, I visited the museum" or "I visited the museum yesterday."</Typography>
                            <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px' }}>3. Use Specific Dates for Clarity: Be as specific as possible, like "On March 15th, I started my new job" to provide clear context.</Typography>
                            <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px' }}>4. Combine with Past Continuous for Background: Use past continuous for ongoing background actions when describing events, e.g., "While I was walking home yesterday, I saw a strange animal." </Typography>
                            <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px' }}>5. Sequence with Expressions: Use "first," "then," "after that," to narrate events in order, making your story easy to follow.</Typography>
                        </Box>
                    </Box>



                </Box>
                <Box sx={{ width: '539px', height: '368px', borderRadius: '20px', bgcolor: '#4F8AE3', position: 'absolute', top: '314px', left: '55px', zIndex: 0 }}></Box>
            </Box>
            <img style={{ position: 'absolute', bottom: '20px' }} src={imagen1} alt="" />
            <img style={{ position: 'absolute', bottom: '68px' }} src={imagen2} alt="" />
            <Box sx={{ width: '100%', textAlign: 'center', position: 'absolute', bottom: '9px', height: '15px' }}>
                <Typography sx={{ fontSize: '12px', fontWeight: 600 }}>87</Typography>
            </Box>
        </Stack>
    )
}

export default Page54