import { Stack, Box, Typography } from '@mui/material'
import React from 'react'
import imagen1 from '../../../../assets/imgBookPages/page98_1.png'
const Page98 = () => {
    return (
        <Stack sx={{ width: '630px', height: '842px', border: 1 }}>

            <Stack sx={{ pl: '33px', pt: '60px', pr: '25px', height: '837px', width: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }} >

                <Box component='article'>
                    <Box component='div' sx={{ width: '454px', height: '41px', borderRadius: '20px', bgcolor: '#D9E8FF', display: 'flex', alignItems: 'center' }}>
                        <Typography sx={{ ml: '33px', fontWeight: 700, fontSize: '20px', color: '#164773' }}>
                            2.- Grammar Exercise: Making Orders
                        </Typography>
                    </Box>

                    <ul style={{ marginTop: '20px', marginBottom: '20px', paddingLeft: '23px', width: '332px', height: '15px' }}>
                        <li style={{ fontSize: '12px' }}>
                            <Typography sx={{ fontWeight: 600, fontSize: '12px' }}>Read the following sentences. Practice</Typography>
                        </li>
                    </ul>


                    <Box component='div' sx={{ display: 'flex', width: '572px', justifyContent: 'space-between' }}>
                        <Box component='span' sx={{ width: '318px', height: '354px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',alignItems:'start' }}>
                            <Typography sx={{ fontSize: '12px', fontWeight: 400 }}><b style={{ fontWeight: 700 }}>1.</b> I <b>would</b> like a ham sandwich, please.</Typography>
                            <Typography sx={{ fontSize: '12px', fontWeight: 400 }}><b style={{ fontWeight: 700 }}>2.</b> Could I have <b>an</b> iced tea? </Typography>
                            <Typography sx={{ fontSize: '12px', fontWeight: 400 }}><b style={{ fontWeight: 700 }}>3.</b> May I get <b>a</b> latte with almond milk? </Typography>
                            <Typography sx={{ fontSize: '12px', fontWeight: 400 }}><b style={{ fontWeight: 700 }}>4.</b> I'll have <b>the</b> Caesar salad, please. </Typography>
                            <Typography sx={{ fontSize: '12px', fontWeight: 400 }}><b style={{ fontWeight: 700 }}>5.</b> Can I get <b>a</b> slice of cheesecake <b>and</b> a cappuccino?</Typography>
                            <Typography sx={{ fontSize: '12px', fontWeight: 400 }}><b style={{ fontWeight: 700 }}>6.</b> I'd like <b>to try the</b> vegetarian pizza, please.</Typography>
                            <Typography sx={{ fontSize: '12px', fontWeight: 400 }}><b style={{ fontWeight: 700 }}>7.</b> Could you bring me <b> a bottle of</b> sparkling water?</Typography>
                            <Typography sx={{ fontSize: '12px', fontWeight: 400 }}><b style={{ fontWeight: 700 }}>8.</b> I'll take <b>two</b> blueberry muffins, please.</Typography>
                            <Typography sx={{ fontSize: '12px', fontWeight: 400 }}><b style={{ fontWeight: 700 }}>9.</b> Can I have <b>a</b> bagel with cream cheese <b>and</b> a black coffee? </Typography>
                            <Typography sx={{ fontSize: '12px', fontWeight: 400 }}><b style={{ fontWeight: 700 }}>10.</b> I would like <b>a</b> chocolate croissant, please.</Typography>
                        </Box>
                        <img style={{ width: '228px', height: '354px' }} src={imagen1} alt="" />
                    </Box>
                </Box>

                <Box component='article'>
                    <Box component='div' sx={{ width: '523px', height: '41px', borderRadius: '20px', bgcolor: '#D9E8FF', display: 'flex', alignItems: 'center' }}>
                        <Typography sx={{ ml: '33px', fontWeight: 700, fontSize: '20px', color: '#164773' }}>
                            3.- Pronunciation Exercise: Polite Requests
                        </Typography>
                    </Box>
                    <Box component='div' sx={{ py: '15px' }}>
                        <ul>
                            <li style={{ fontSize: '12px' }}>
                                <Typography sx={{ fontWeight: 400, fontSize: '12px' }}>Practice saying: "Could I get a slice of cake?" Notice the intonation.</Typography></li>
                        </ul>
                    </Box>
                </Box>

                <Box component='article'>
                    <Box component='div' sx={{ width: '523px', height: '41px', borderRadius: '20px', bgcolor: '#D9E8FF', display: 'flex', alignItems: 'center' }}>
                        <Typography sx={{ ml: '33px', fontWeight: 700, fontSize: '20px', color: '#164773' }}>
                            4.- Speaking Activity: Role-Play Café Scene
                        </Typography>
                    </Box>
                    <Box component='div' sx={{ py: '15px' }}>
                        <ul>
                            <li style={{ fontSize: '12px' }}>
                                <Typography sx={{ fontWeight: 400, fontSize: '12px' }}>Role-play ordering at a café with a partner.</Typography></li>
                        </ul>
                    </Box>
                </Box>
            </Stack>

            <Stack sx={{ height: '25px', width: '100%', textAlign: 'center' }}>
                <Typography sx={{ fontWeight: 600, fontSize: '12px' }}>
                    32
                </Typography>
            </Stack>

        </Stack>
    )
}

export default Page98
