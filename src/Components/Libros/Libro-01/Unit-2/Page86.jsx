import { Box, Stack, Typography } from '@mui/material'
import React from 'react'
import imagen1 from '../../../../assets/imgBookPages/page86_1.png'
import imagen2 from '../../../../assets/imgBookPages/page86_2.png'

const Page86 = () => {
    return (
        <Stack sx={{ width: '630px', height: '842px', position: 'relative', border: 1, paddingTop: '31px', display: 'flex', flexDirection: 'column' }}>

            <img style={{ width: '181px', height: '180px', position: 'absolute', bottom: '0', right: '0' }} src={imagen2} alt="" />
            <Box component='div' sx={{ width: '567.68px', minHeight: '41px', borderRadius: '20px', bgcolor: '#D9E8FF', display: 'flex', alignItems: 'start', marginLeft: '33px' }}>
                <Typography sx={{ ml: '35px', fontWeight: 700, fontSize: '20px', color: '#164773', marginTop: '5px' }}>
                    3. Grammar Focus: it’s/it’s not
                </Typography>
            </Box>

            <table style={{ width: '573.04px', height: '195.41px', marginTop: '44px', marginLeft: '28px', borderCollapse: 'collapse' }}>
                <tr>
                    <th style={{ width: '89px', height: '1/5', border: '1px solid #8988AA', backgroundColor: '#164773', fontWeight: 700, fontsize: '12px', fontFamily: "Montserrat", textAlign: 'center', color: '#FFFFFF', fontFamily: 'Inter' }}>Contraction</th>
                    <th style={{ width: '91.13px', height: '1/5', border: '1px solid #8988AA', backgroundColor: '#164773', fontWeight: 700, fontsize: '12px', fontFamily: "Montserrat", textAlign: 'start', paddingLeft: '10px', color: '#FFFFFF', fontFamily: 'Inter' }}>Meaning</th>
                    <th style={{ width: '224px', height: '1/5', border: '1px solid #8988AA', backgroundColor: '#164773', fontWeight: 700, fontsize: '12px', fontFamily: "Montserrat", textAlign: 'start', paddingLeft: '10px', color: '#FFFFFF', fontFamily: 'Inter' }}>Use</th>
                    <th style={{ width: '168.91px', height: '1/5', border: '1px solid #8988AA', backgroundColor: '#164773', fontWeight: 700, fontsize: '12px', fontFamily: "Montserrat", textAlign: 'start', paddingLeft: '10px', color: '#FFFFFF', fontFamily: 'Inter' }}>Example</th>
                </tr>
                <tr>
                    <td style={{ width: '89px', height: '1/5', border: '1px solid #8988AA' }}>It’s</td>
                    <td style={{ width: '91,13', height: '1/5', border: '1px solid #8988AA' }}>It is/ It has</td>
                    <td style={{ width: '224px', height: '1/5', border: '1px solid #8988AA' }}>Stating a fact, condition; or identification</td>
                    <td style={{ width: '168.91px', height: '1/5', border: '1px solid #8988AA' }}>It’s a sunny day.</td>
                </tr>
                <tr>
                    <td style={{ width: '89px', height: '1/5', border: '1px solid #8988AA' }}></td>
                    <td style={{ width: '91,13', height: '1/5', border: '1px solid #8988AA' }}></td>
                    <td style={{ width: '224px', height: '1/5', border: '1px solid #8988AA' }}></td>
                    <td style={{ width: '168.91px', height: '1/5', border: '1px solid #8988AA' }}>It’s my book.</td>
                </tr>
                <tr>
                    <td style={{ width: '89px', height: '1/5', border: '1px solid #8988AA' }}>I’ts not</td>
                    <td style={{ width: '91,13', height: '1/5', border: '1px solid #8988AA' }}>it is not</td>
                    <td style={{ width: '224px', height: '1/5', border: '1px solid #8988AA' }}>Negating a statement or condition</td>
                    <td style={{ width: '168.91px', height: '1/5', border: '1px solid #8988AA' }}>It’s not raining.</td>
                </tr>
                <tr>
                    <td style={{ width: '89px', height: '1/5', border: '1px solid #8988AA' }}></td>
                    <td style={{ width: '91,13', height: '1/5', border: '1px solid #8988AA' }}></td>
                    <td style={{ width: '224px', height: '1/5', border: '1px solid #8988AA' }}></td>
                    <td style={{ width: '168.91px', height: '1/5', border: '1px solid #8988AA' }}>It’s not my phone</td>
                </tr>

            </table>

            <Box sx={{ width: '100%', height: '218px', display: 'flex', flexDirection: 'row', marginLeft: '28px', alignItems: 'center', marginTop: '31.59px' }}>
                <Box sx={{ height: '100%', width: '358px' }}>
                    <Box sx={{ height: '34px', width: '161px', background: 'linear-gradient(to right, #AEAEC1,#C1C1D1,#FFFFFF)' }}>
                        <Typography sx={{ fontSize: '12px', fontWeight: 600, marginLeft: '12.33px', paddingTop: '10px' }}>
                            Common Mistakes:
                        </Typography>
                    </Box>

                    <Typography sx={{ width: '337px', height: '47px', fontSize: '12px', fontWeight: 400, marginTop: '9px' }}>
                        • Confusing "it's" with "its" (possessive form). Remember, "it's" is always a contraction  for "it is" or "it has," while "its" shows possession.
                    </Typography>

                    <Box sx={{ width: '224px', height: '44.73px', border: '2px solid #00C938', borderRadius: '20px', marginLeft: '19.33px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '19.64px' }}>
                        <Typography sx={{ fontSize: '12px', fontWeight: 400, fontStyle: 'italic' }}>
                            <b style={{ fontWeight: 600, fontSize: '12px', color: '#00C938', fontStyle: 'normal' }}>Correct: </b>It's a beautiful cat.
                        </Typography>
                    </Box>

                    <Box sx={{ width: '224px', height: '44.73px', border: '2px solid #FF462D', borderRadius: '20px', marginLeft: '19.33px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '19.64px' }}>
                        <Typography sx={{ fontSize: '12px', fontWeight: 400, width: '170.72px', height: '39.49px' }}>
                            <b style={{ fontWeight: 600, fontSize: '12px', color: '#FF462D', fontStyle: 'normal' }}>Incorrect: </b>The cat licked it's paws. (should be "its")
                        </Typography>
                    </Box>

                </Box>


                <img style={{ width: '216px', height: '193px' }} src={imagen1} alt="" />


            </Box>

            <Box sx={{ width: '100%', height: '208px', marginLeft: '28px', marginTop: '34.27px' }}>
                <Typography sx={{ marginLeft: '2px', fontSize: '12px', fontWeight: 600 }}>
                    Practice Exercises:
                </Typography>
                <Box sx={{ width: '270.78px', border: '2px solid #D9E8FF ', marginTop: '5px' }}></Box>

                <Box sx={{ width: '100%', height: '175px', display: 'flex', marginTop: '9px' }}>
                    
                    <Box sx={{ width: '303.7px', marginLeft: '5px' }}>
                        <Box sx={{ width: '100%', height: '39px', display: 'flex', gap: '11.39px', alignItems: 'center' }}>
                            <img style={{ width: '27px', height: '28px' }} src="" alt="" />
                            <Typography sx={{ fontSize: '12px', fontWeight: 600 }}>
                                Fill in the blanks with 'it's' or 'it's not':
                            </Typography>
                        </Box>
                        <Box sx={{ width: '240px', height: '123px', display: 'flex', flexDirection: 'column', marginLeft: '8px', gap: '12px', marginTop: '13px' }}>
                            <Typography sx={{ fontWeight: 400, fontSize: '12px' }}><b style={{ fontWeight: 600 }}>1.</b> ___________ a big city. It’s small </Typography>
                            <Typography sx={{ fontWeight: 400, fontSize: '12px' }}><b style={{ fontWeight: 600 }}>2.</b> ___________ a book. It’s a notebook </Typography>
                            <Typography sx={{ fontWeight: 400, fontSize: '12px' }}><b style={{ fontWeight: 600 }}>3.</b> ___________ a big house </Typography>
                            <Typography sx={{ fontWeight: 400, fontSize: '12px' }}><b style={{ fontWeight: 600 }}>4.</b> ___________ your dog </Typography>

                        </Box>
                    </Box>

                    <Box sx={{ width: '303.7px' }}>
                        <Box sx={{ width: '100%', height: '39px', display: 'flex', gap: '11.39px', alignItems: 'center' }}>
                            <img style={{ width: '27px', height: '28px' }} src="" alt="" />
                            <Typography sx={{ fontSize: '12px', fontWeight: 600 }}>
                                Rewrite the sentences using 'it's not':
                            </Typography>
                        </Box>
                        <Typography sx={{ fontWeight: 400, fontSize: '12px',marginTop:'4px',marginLeft:'7px' }}><b style={{ fontWeight: 600 }}>1.</b> It is a cloudy day. </Typography>
                        <Box sx={{width:'127px',border:'0.5px solid black',marginTop:'29px',marginLeft:'7px'}}></Box>
                        <Typography sx={{ fontWeight: 400, fontSize: '12px',marginTop:'25px',marginLeft:'7px' }}><b style={{ fontWeight: 600 }}>2.</b> It is my jacket. </Typography>
                        <Box sx={{width:'127px',border:'0.5px solid black',marginTop:'29px',marginLeft:'7px'}}></Box>
                    </Box>


                </Box>
            </Box>

            <Box sx={{width:'100%',textAlign:'center',position:'absolute',bottom:'9px'}}>
                <Typography sx={{fontSize:'12px',fontWeight:600}}>13</Typography>
            </Box>
        </Stack>
    )
}

export default Page86