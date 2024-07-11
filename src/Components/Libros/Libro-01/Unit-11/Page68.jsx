import { Box, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material'
import React from 'react'
import imagen1 from '../../../../assets/imgBookPages/page68_1.png'
import ModalExercises from '../../../../Libro01/Unit-01/ModalExercises'

const Page68 = () => {
    return (
        <Stack sx={{ width: '630px', height: '842px', border: 1, position: 'relative' }}>
            <Box sx={{ width: '570px', height: '100%', paddingX: '30px', paddingTop: '35px', display: 'flex', flexDirection: 'column', gap: '47px' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Box sx={{ width: '273px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <img style={{ width: '100%', height: '144px' }} src={imagen1} alt="" />
                        <Typography sx={{ fontSize: '12px', fontWeight: 600, lineHeight: '14.63px' }}>Lin's Adventure:</Typography>
                        <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px', textAlign: 'justify' }}>Lin was born in China in 1992. She always wanted to travel the world. After finishing college,  she got a job and saved money for her dream. In 2017, Lin started her journey. She visited 10  countries in one year, including Italy, Brazil, and Japan. Lin says this experience taught her a lot  about independence and bravery.</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'end', gap: '20px',paddingTop:'20px' }}>
                        <Box sx={{ display: 'flex', gap: '11px' }}>
                            <ModalExercises />
                            <Typography sx={{ fontSize: '12px', fontWeight: 600, lineHeight: '14.63px', width: '213px' }}>How many countries did Lin visit in one year?</Typography>
                        </Box>
                        <Box sx={{ width: '213px', display: 'flex', flexDirection: 'column', gap: '3px' }}>
                            <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px' }}>- A) 5</Typography>
                            <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px' }}>- B) 10</Typography>
                            <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px' }}>- C) 15</Typography>
                        </Box>
                        <Box sx={{ display: 'flex', gap: '11px',paddingTop:'20px' }}>
                            <ModalExercises />
                            <Typography sx={{ fontSize: '12px', fontWeight: 600, lineHeight: '14.63px', width: '213px' }}>What did Lin learn from her experience?</Typography>
                        </Box>
                        <Box sx={{ width: '213px', display: 'flex', flexDirection: 'column', gap: '3px' }}>
                            <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px' }}>- A) Music </Typography>
                            <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px' }}>- B) Cooking </Typography>
                            <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px' }}>- C) Independence and bravery</Typography>
                        </Box>
                    </Box>
                </Box>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    <Box sx={{ width: '293px', height: '41px', borderRadius: '20px', bgcolor: '#D9E8FF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Typography sx={{ fontSize: '20px', fontWeight: 700, lineHeight: '24.38px', color: '#164773' }}>5.- Vocabulary Focus</Typography>
                    </Box>
                    <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px',paddingBottom:'10px' }}>Adverbs of Degree: Uses and Examples</Typography>
                    <TableContainer sx={{ width: '573px',  border: '1px solid #8988AA' }}>
                        <Table>
                            <TableHead>
                                <TableRow sx={{ height: '40px', bgcolor: '#164773' }}>
                                    <TableCell sx={{ width: '67px', height: '100%', padding: 0, borderRight: '1px solid #8988AA', paddingLeft: '7px' }}><Typography sx={{ fontSize: '12px', fontWeight: 700, fontFamily: 'Inter', color: '#FFFFFF',lineHeight:'18px' }}>adverb of Degree</Typography></TableCell>
                                    <TableCell sx={{ width: '171px', height: '100%', padding: 0, borderRight: '1px solid #8988AA', paddingLeft: '7px' }}><Typography sx={{ fontSize: '12px', fontWeight: 700, fontFamily: 'Inter', color: '#FFFFFF',lineHeight:'18px' }}>Use</Typography></TableCell>
                                    <TableCell sx={{ width: '213px', height: '100%', padding: 0,  paddingLeft: '7px' }}><Typography sx={{ fontSize: '12px', fontWeight: 700, fontFamily: 'Inter', color: '#FFFFFF',lineHeight:'18px' }}>Example Sentence</Typography></TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                <TableRow sx={{ height: '40px'}}>
                                    <TableCell sx={{ width: '67px', height: '100%', padding: 0, borderRight: '1px solid #8988AA', paddingLeft: '7px' }}><Typography sx={{ fontSize: '12px', fontWeight: 400, fontFamily: 'Inter',lineHeight:'18px' }}>Very</Typography></TableCell>
                                    <TableCell sx={{ width: '271px', height: '100%', padding: 0, borderRight: '1px solid #8988AA', paddingLeft: '7px' }}><Typography sx={{ fontSize: '12px', fontWeight: 400, fontFamily: 'Inter',lineHeight:'18px',width:'260px' }}>To emphasize a high degree or intensity of an action or quality.</Typography></TableCell>
                                    <TableCell sx={{ width: '213px', height: '100%', padding: 0, paddingLeft: '7px' }}><Typography sx={{ fontSize: '12px', fontWeight: 400, fontFamily: 'Inter',lineHeight:'18px' }}>She is very excited about the trip.</Typography></TableCell>
                                </TableRow>
                                <TableRow sx={{ height: '40px'}}>
                                    <TableCell sx={{ width: '67px', height: '100%', padding: 0, borderRight: '1px solid #8988AA', paddingLeft: '7px' }}><Typography sx={{ fontSize: '12px', fontWeight: 400, fontFamily: 'Inter',lineHeight:'18px' }}>Quite</Typography></TableCell>
                                    <TableCell sx={{ width: '271px', height: '100%', padding: 0, borderRight: '1px solid #8988AA', paddingLeft: '7px' }}><Typography sx={{ fontSize: '12px', fontWeight: 400, fontFamily: 'Inter',lineHeight:'18px',width:'260px' }}>To indicate a moderate or fairly high degree.</Typography></TableCell>
                                    <TableCell sx={{ width: '213px', height: '100%', padding: 0, paddingLeft: '7px' }}><Typography sx={{ fontSize: '12px', fontWeight: 400, fontFamily: 'Inter',lineHeight:'18px' }}>She is very excited about the trip.</Typography></TableCell>
                                </TableRow>
                                <TableRow sx={{ height: '40px'}}>
                                    <TableCell sx={{ width: '67px', height: '100%', padding: 0, borderRight: '1px solid #8988AA', paddingLeft: '7px' }}><Typography sx={{ fontSize: '12px', fontWeight: 400, fontFamily: 'Inter',lineHeight:'18px' }}>Extremely</Typography></TableCell>
                                    <TableCell sx={{ width: '271px', height: '100%', padding: 0, borderRight: '1px solid #8988AA', paddingLeft: '7px' }}><Typography sx={{ fontSize: '12px', fontWeight: 400, fontFamily: 'Inter',lineHeight:'18px',width:'260px' }}>To express a very high degree or intensity, often the highest in a given context.</Typography></TableCell>
                                    <TableCell sx={{ width: '213px', height: '100%', padding: 0, paddingLeft: '7px' }}><Typography sx={{ fontSize: '12px', fontWeight: 400, fontFamily: 'Inter',lineHeight:'18px' }}>The movie was quite interesting.</Typography></TableCell>
                                </TableRow>
                                <TableRow sx={{ height: '40px'}}>
                                    <TableCell sx={{ width: '67px', height: '100%', padding: 0, borderRight: '1px solid #8988AA', paddingLeft: '7px' }}><Typography sx={{ fontSize: '12px', fontWeight: 400, fontFamily: 'Inter',lineHeight:'18px' }}>Rather</Typography></TableCell>
                                    <TableCell sx={{ width: '271px', height: '100%', padding: 0, borderRight: '1px solid #8988AA', paddingLeft: '7px' }}><Typography sx={{ fontSize: '12px', fontWeight: 400, fontFamily: 'Inter',lineHeight:'18px',width:'260px' }}>Used to suggest that something is somewhat or to a certain extent.</Typography></TableCell>
                                    <TableCell sx={{ width: '213px', height: '100%', padding: 0, paddingLeft: '7px' }}><Typography sx={{ fontSize: '12px', fontWeight: 400, fontFamily: 'Inter',lineHeight:'18px' }}>He was rather tired after the journey.</Typography></TableCell>
                                </TableRow>
                                <TableRow sx={{ height: '40px'}}>
                                    <TableCell sx={{ width: '67px', height: '100%', padding: 0, borderRight: '1px solid #8988AA', paddingLeft: '7px' }}><Typography sx={{ fontSize: '12px', fontWeight: 400, fontFamily: 'Inter',lineHeight:'18px' }}>Too</Typography></TableCell>
                                    <TableCell sx={{ width: '271px', height: '100%', padding: 0, borderRight: '1px solid #8988AA', paddingLeft: '7px' }}><Typography sx={{ fontSize: '12px', fontWeight: 400, fontFamily: 'Inter',lineHeight:'18px',width:'260px' }}>Indicates that something is more than necessary or desirable.</Typography></TableCell>
                                    <TableCell sx={{ width: '213px', height: '100%', padding: 0, paddingLeft: '7px' }}><Typography sx={{ fontSize: '12px', fontWeight: 400, fontFamily: 'Inter',lineHeight:'18px' }}>The soup is too salty.</Typography></TableCell>
                                </TableRow>
                                <TableRow sx={{ height: '40px'}}>
                                    <TableCell sx={{ width: '67px', height: '100%', padding: 0, borderRight: '1px solid #8988AA', paddingLeft: '7px' }}><Typography sx={{ fontSize: '12px', fontWeight: 400, fontFamily: 'Inter',lineHeight:'18px' }}>Enough</Typography></TableCell>
                                    <TableCell sx={{ width: '271px', height: '100%', padding: 0, borderRight: '1px solid #8988AA', paddingLeft: '7px' }}><Typography sx={{ fontSize: '12px', fontWeight: 400, fontFamily: 'Inter',lineHeight:'18px',width:'260px' }}>Suggests an adequate or sufficient degree.</Typography></TableCell>
                                    <TableCell sx={{ width: '213px', height: '100%', padding: 0, paddingLeft: '7px' }}><Typography sx={{ fontSize: '12px', fontWeight: 400, fontFamily: 'Inter',lineHeight:'18px' }}>She is old enough to make her own decisions.</Typography></TableCell>
                                </TableRow>
                                
                               
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Box>
            </Box>
            <Box sx={{ width: '100%', textAlign: 'center', position: 'absolute', bottom: '9px', height: '15px' }}>
                <Typography sx={{ fontSize: '12px', fontWeight: 600 }}>113</Typography>
            </Box>
        </Stack>
    )
}

export default Page68