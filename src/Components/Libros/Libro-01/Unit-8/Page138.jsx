import React from 'react'
import { Box, List, ListItem, ListItemText, Stack, Typography } from '@mui/material'
import imagen1 from '../../../../assets/imgBookPages/page54_3.png'

const Page138 = () => {
    return (
        <Stack sx={{ width: '630px', height: '842px', border: 1, position: 'relative' }}>
            <Box sx={{ width: '100%', height: '100%', paddingLeft: '27px', paddingTop: '42px' }}>
                <Box sx={{ width: '260px', height: '41px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '20px', bgcolor: '#D9E8FF', marginLeft: '9px' }}>
                    <Typography sx={{ fontSize: '20px', fontWeight: 700, lineHeight: '24.38px', color: '#164773' }}>5.- Grammar Plus</Typography>
                </Box>
                <Typography sx={{ fontSize: '12px', fontWeight: 700, lineHeight: '14.63px', paddingLeft: '5px', marginTop: '27px' }}>Simple Past tense</Typography>
                <List sx={{ width: '580px', height: '339px', padding: 0, marginTop: '39px', border: '1px solid #8988AA' }}>
                    <ListItem sx={{ width: '100%', height: '40px', padding: 0, borderBottom: '1px solid #8988AA' }}>
                        <ListItemText sx={{ width: '126px', height: '100%', padding: '0px 0px 0px 7px', bgcolor: '#164773', borderRight: '1px solid #8988AA', display: 'flex', alignItems: 'center' }}><Typography sx={{ fontSize: '12px', fontWeight: 700, lineHeight: '18px', color: '#FFFFFF', fontFamily: 'Inter' }}>Aspect</Typography></ListItemText>
                        <ListItemText sx={{ width: '206px', height: '100%', padding: '0px 0px 0px 7px', bgcolor: '#164773', borderRight: '1px solid #8988AA', display: 'flex', alignItems: 'center' }}><Typography sx={{ fontSize: '12px', fontWeight: 700, lineHeight: '18px', color: '#FFFFFF', fontFamily: 'Inter' }}>Detail</Typography></ListItemText>
                        <ListItemText sx={{ width: '248px', height: '100%', padding: '0px 0px 0px 7px', bgcolor: '#164773', display: 'flex', alignItems: 'center' }}><Typography sx={{ fontSize: '12px', fontWeight: 700, lineHeight: '18px', color: '#FFFFFF', fontFamily: 'Inter' }}>Examples</Typography></ListItemText>
                    </ListItem>
                    <ListItem sx={{ width: '100%', height: '84px', padding: 0, borderBottom: '1px solid #8988AA' }}>
                        <ListItemText sx={{ width: '126px', height: '100%', padding: '10px 0px 0px 7px', borderRight: '1px solid #8988AA' }}><Typography sx={{ fontSize: '12px', fontWeight: 700, lineHeight: '18px', fontFamily: 'Inter' }}>Formation</Typography></ListItemText>
                        <ListItemText sx={{ width: '206px', height: '100%', padding: '0px 0px 0px 7px', borderRight: '1px solid #8988AA', display: 'flex', alignItems: 'center' }}><Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '18px', fontFamily: 'Inter' }}>Regular Verbs:<br /> Add -ed to the base form.<br /> Irregular Verbs: <br />Change the verb form.</Typography></ListItemText>
                        <ListItemText sx={{ width: '248px', height: '100%', padding: '10px 0px 0px 7px' }}><Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '18px', fontFamily: 'Inter' }}>Regular: talk → talked, watch →  watched Irregular: go → went,  have → had</Typography></ListItemText>
                    </ListItem>
                    <ListItem sx={{ width: '100%', height: '67px', padding: 0, borderBottom: '1px solid #8988AA' }}>
                        <ListItemText sx={{ width: '126px', height: '100%', padding: '10px 0px 0px 7px', borderRight: '1px solid #8988AA' }}><Typography sx={{ fontSize: '12px', fontWeight: 700, lineHeight: '18px' }}>Usage</Typography></ListItemText>
                        <ListItemText sx={{ width: '206px', height: '100%', padding: '0px 0px 0px 7px', borderRight: '1px solid #8988AA', display: 'flex', alignItems: 'center' }}><Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '18px', fontFamily: 'Inter' }}>Describe actions/events in<br /> the past at a specific time,<br /> completed actions, or past habits.</Typography></ListItemText>
                        <ListItemText sx={{ width: '248px', height: '100%', padding: '0px 0px 0px 7px', display: 'flex', alignItems: 'center' }}><Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '18px' }}>I visited Paris last year.<br /> She watched a movie.<br /> They often played in the park as  kids.</Typography></ListItemText>
                    </ListItem>
                    <ListItem sx={{ width: '100%', height: '40px', padding: 0, borderBottom: '1px solid #8988AA' }}>
                        <ListItemText sx={{ width: '126px', height: '100%', padding: '0px 0px 0px 7px', borderRight: '1px solid #8988AA', display: 'flex', alignItems: 'center' }}><Typography sx={{ fontSize: '12px', fontWeight: 700, lineHeight: '18px' }}>Negative Form</Typography></ListItemText>
                        <ListItemText sx={{ width: '206px', height: '100%', padding: '0px 0px 0px 7px', borderRight: '1px solid #8988AA', display: 'flex', alingnItems: 'center' }}><Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '18px', fontFamily: 'Inter' }}>Use 'did not' (didn't) + base <br />form of the verb.</Typography></ListItemText>
                        <ListItemText sx={{ width: '248px', height: '100%', padding: '0px 0px 0px 7px', display: 'flex', alignItems: 'center' }}><Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '18px' }}>I didn’t see him yesterday.<br /> She didn’t go to the concert.</Typography></ListItemText>
                    </ListItem>
                    <ListItem sx={{ width: '100%', height: '40px', padding: 0, borderBottom: '1px solid #8988AA' }}>
                        <ListItemText sx={{ width: '126px', height: '100%', padding: '0px 0px 0px 7px', borderRight: '1px solid #8988AA', display: 'flex', alignItems: 'center' }}><Typography sx={{ fontSize: '12px', fontWeight: 700, lineHeight: '18px' }}>Question Form</Typography></ListItemText>
                        <ListItemText sx={{ width: '206px', height: '100%', padding: '0px 0px 0px 7px', borderRight: '1px solid #8988AA', display: 'flex', alignItems: 'center' }}><Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '18px', fontFamily: 'Inter' }}>Place 'did' before the subject + base form of the verb.</Typography></ListItemText>
                        <ListItemText sx={{ width: '248px', height: '100%', padding: '0px 0px 0px 7px', display: 'flex', alignItems: 'center' }}><Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '18px' }}>Did you finish the report?<br /> Did they come to your party?</Typography></ListItemText>
                    </ListItem>
                    <ListItem sx={{ width: '100%', height: '68px', padding: 0 }}>
                        <ListItemText sx={{ width: '126px', height: '100%', padding: '10px 0px 0px 7px', borderRight: '1px solid #8988AA' }}><Typography sx={{ fontSize: '12px', fontWeight: 700, lineHeight: '18px' }}>Time Expressions</Typography></ListItemText>
                        <ListItemText sx={{ width: '206px', height: '100%', padding: '0px 0px 0px 7px', borderRight: '1px solid #8988AA', display: 'flex', alignItems: 'center' }}><Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '18px', fontFamily: 'Inter' }}>yesterday, last night, last week, last year, two days ago, in 1990, when I was a child, etc.</Typography></ListItemText>
                        <ListItemText sx={{ width: '248px', height: '100%', padding: '0px 0px 0px 7px', display: 'flex', alignItems: 'center' }}><Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '18px' }}>I met her yesterday.<br /> We went to Spain last summer.<br /> He was born in 1985.</Typography></ListItemText>
                    </ListItem>
                </List>

                <Box sx={{width:'576px',display:'flex',justifyContent:'center',position:'relative'}}>
                <Box sx={{ width: '542px', height: '131px', bgcolor: '#D9E8FF', borderRadius: '20px',marginTop:'51px',zIndex:1, position: 'relative' }}>
                    <Box sx={{ width: '100%', height: '100%', paddingLeft: '37px',display:'flex',flexDirection:'column',gap:'10px' }}>
                        <Box sx={{ display: 'flex', alignItems: 'end', height: '38px' }}>
                            <Typography sx={{ fontSize: '15px', fontWeight: 600, lineHeight: '18.29px' }}>Total tip: Be careful</Typography>
                            <img style={{ width: '38px', height: '38px' }} src={imagen1} alt="" />
                        </Box>
                        <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px', width: '495px' }}>Pay close attention to the regular and irregular forms of verbs, and practice using them  in context. Remember to use the base form of the verb for questions an negative  statements.</Typography>
                    </Box>
                </Box>
                <Box sx={{ width: '542px', height: '131px', bgcolor: '#4F8AE3', borderRadius: '20px',position:'absolute',top:'60px',left:'25 px',zIndex:0 }}></Box>
                </Box>
            </Box>

            <Box sx={{ width: '100%', textAlign: 'center', position: 'absolute', bottom: '9px', height: '15px' }}>
                <Typography sx={{ fontSize: '12px', fontWeight: 600 }}>88</Typography>
            </Box>
        </Stack>
    )
}

export default Page138