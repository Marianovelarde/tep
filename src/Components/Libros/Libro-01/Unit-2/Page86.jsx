import { Box, Stack, Typography } from '@mui/material'
import React from 'react'

const Page86 = () => {
    return (
        <Stack sx={{ width: '630px', height: '842px', border: 1, paddingTop: '31px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

            <Box component='div' sx={{ width: '567.68px', minHeight: '41px', borderRadius: '20px', bgcolor: '#D9E8FF', display: 'flex', alignItems: 'start' }}>
                <Typography sx={{ ml: '68px', fontWeight: 700, fontSize: '20px', color: '#164773' }}>
                    3. Grammar Focus: it’s/it’s not
                </Typography>
            </Box>

            <table style={{ width: '573.04px', height: '195.41px', marginTop: '44px',borderCollapse:'collapse' }}>
                <tr>
                    <th style={{ width: '89px', height: '1/5', border: '1px solid #8988AA',backgroundColor:'#164773',fontWeight: 700, fontsize: '12px', fontFamily: "Montserrat", textAlign: 'center',color:'#FFFFFF',fontFamily:'Inter' }}>Contraction</th>
                    <th style={{ width: '91.13px', height: '1/5', border: '1px solid #8988AA',backgroundColor:'#164773',fontWeight: 700, fontsize: '12px', fontFamily: "Montserrat", textAlign: 'start',paddingLeft:'10px',color:'#FFFFFF',fontFamily:'Inter' }}>Meaning</th>
                    <th style={{ width: '224px', height: '1/5', border: '1px solid #8988AA',backgroundColor:'#164773',fontWeight: 700, fontsize: '12px', fontFamily: "Montserrat", textAlign: 'start',paddingLeft:'10px',color:'#FFFFFF',fontFamily:'Inter' }}>Use</th>
                    <th style={{ width: '168.91px', height: '1/5', border: '1px solid #8988AA',backgroundColor:'#164773',fontWeight: 700, fontsize: '12px', fontFamily: "Montserrat", textAlign: 'start',paddingLeft:'10px',color:'#FFFFFF',fontFamily:'Inter' }}>Example</th>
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

            <Stack>
                <Box sx={{height:'34px',width:'161px'}}>
                    <Typography>
                    Common Mistakes:
                    </Typography>
                </Box>

                <Typography>
                    
                </Typography>

            </Stack>
        </Stack>
    )
}

export default Page86