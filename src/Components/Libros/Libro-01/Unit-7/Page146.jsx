import { Box, Stack, Typography } from '@mui/material'
import React from 'react'
import imagen1 from '../../../../assets/imgBookPages/page146_1.png'
import imagen2 from '../../../../assets/imgBookPages/page146_2.png'

const Page146 = () => {
    return (
        <Stack sx={{ width: '630px', height: '842px', border: 1, position: 'relative' }}>

            <Box sx={{ width: '558px', height: '100%', paddingTop: '49px', margin: 'auto' }}>

                <Box sx={{ width: '230px', height: '41px', borderRadius: '20px', bgcolor: '#D9E8FF', display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '18px' }}>
                    <Typography sx={{ fontSize: '20px', fontWeight: 700, lineHeight: '24.38px', color: '#164773' }}>3.- Conversation</Typography>
                </Box>
                <Box sx={{ width: '528px', height: '229.76px', backgroundImage: `url(${imagen2})`, marginTop: '22px' }}>
                    <Box sx={{ width: '428px', height: '159px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', paddingTop: '25px', paddingLeft: '18px' }}>
                        <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px' }}>
                            <b style={{ fontWeight: 700 }}>Customer:</b> Excuse me, how much is this jacket?
                        </Typography>
                        <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px' }}>
                            <b style={{ fontWeight: 700 }}>Sales Assistant:</b> It's $99.99, but it's on sale today for $74.99.
                        </Typography>
                        <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px' }}>
                            <b style={{ fontWeight: 700 }}>Customer:</b> Do you have it in a size medium?
                        </Typography>
                        <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px' }}>
                            <b style={{ fontWeight: 700 }}>Sales Assistant:</b> Let me check... Yes, we do. Would you like to try it on?
                        </Typography>
                        <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px' }}>
                            <b style={{ fontWeight: 700 }}>Customer:</b> Yes, please. Where are the fitting rooms?
                        </Typography>
                        <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px' }}>
                            <b style={{ fontWeight: 700 }}>Sales Assistant:</b> Right over there, next to the women's section.<br /> After trying it on.
                        </Typography>
                        <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px' }}>
                            <b style={{ fontWeight: 700 }}>Customer:</b> I'll take this, please. Can I pay by credit card?
                        </Typography>
                        <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px' }}>
                            <b style={{ fontWeight: 700 }}>Sales Assistant:</b> Of course. Please follow me to the checkout.
                        </Typography>
                    </Box>
                </Box>

                <Box sx={{ width: '282px', height: '41px', borderRadius: '20px', bgcolor: '#D9E8FF', display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '79px' }}>
                    <Typography sx={{ fontSize: '20px', fontWeight: 700, lineHeight: '24.38px', color: '#164773' }}>4.- Speaking Exercise</Typography>
                </Box>
                <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px', width: '325px',height:'90px',paddingLeft:'14px',marginTop:'23px',textAlign:'justify' }}>
                    Task: With a partner, practice a shopping scenario where one person is the customer looking to buy a gift for a friend, and the other is the sales assistant. Use the vocabulary and expressions provided above. After a few minutes, swap roles. Here are some points to guide your dialogue:
                </Typography>

                <Box sx={{width:'545px',height:'102px',display:'flex',flexDirection:'column',justifyContent:'space-between',marginTop:'23px'}}>
                    <Typography sx={{fontSize:'12px',fontWeight:400, lineHeight: '14.63px'}}>
                        <b>1.</b> The customer is looking for a gift but is unsure what to buy.
                    </Typography>
                    <Typography sx={{fontSize:'12px',fontWeight:400, lineHeight: '14.63px'}}>
                        <b >2.</b> The sales assistant suggests a few options and mentions any current sales or special offers.
                    </Typography>
                    <Typography sx={{fontSize:'12px',fontWeight:400, lineHeight: '14.63px'}}>
                        <b>3.</b> The customer decides on an item and asks questions about it (price, sizes, colors, etc.).
                    </Typography>
                    <Typography sx={{fontSize:'12px',fontWeight:400, lineHeight: '14.63px'}}>
                        <b>4.</b> The sales assistant provides answers and leads the customer to the checkout.
                    </Typography>
                    <Typography sx={{fontSize:'12px',fontWeight:400, lineHeight: '14.63px'}}>
                        <b>5.</b> The customer inquires about the return policy before making the purchase.
                    </Typography>
                </Box>
            </Box>

            <img style={{ width: '220px', height: '249px', position: 'absolute', top: '345px', right: 0 }} src={imagen1} alt="" />
            <Box sx={{ width: '100%', textAlign: 'center', position: 'absolute', bottom: '9px', height: '15px' }}>
                <Typography sx={{ fontSize: '12px', fontWeight: 600 }}>81</Typography>
            </Box>


        </Stack>
    )
}

export default Page146