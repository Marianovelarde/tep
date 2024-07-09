import { Box, Icon, Stack, Typography } from '@mui/material'
import React from 'react'
import imagen1 from '../../../../assets/imgBookPages/page143_1.png'

const Page143 = () => {
    return ( 
        <Stack sx={{ width: '630px', height: '842px', border: 1, position: 'relative' }}>

            <Box sx={{ width: '544px', height: '100%', paddingTop: '46px', display: 'flex', flexDirection: 'column', margin: 'auto' }}>

                <Box sx={{ position: 'relative', width: '542px', height: '152px', borderRadius: '20px', bgcolor: '#D9E8FF', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-evenly', zIndex: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'end', height: '40px' }}>
                        <Typography sx={{ fontSize: '15px', fontWeight: 600, lineHeight: '18.29px' }}>
                            TOTAL TIPS!
                        </Typography>
                        <img style={{ width: '38px', height: '38px' }} src={imagen1} alt="" />
                    </Box>
                    <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px', width: '488px', height: '68px' }}>
                        Answering true/false questions in reading comprehension tests can sometimes be tricky because they require a deep understanding of the text, as well as attention to detail. Here are three tips that might help you improve your accuracy in answering these kinds of questions:
                    </Typography>
                </Box>
                <Box sx={{ width: '546px', height: '163px', bgcolor: '#4F8AE3', position: 'absolute', borderRadius: '20px', top: '46px', left: '51px', zIndex: 0 }}></Box>
                <Box sx={{ width: '542px', display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '36px', marginLeft: '8px' }}>

                    <Box sx={{ width: '100%', height: '111px', borderRadius: '20px', border: '2px solid #4F8AE3 ', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px', width: '488px', height: '68px' }}>
                            1. Understand the Statement Completely: Before deciding if a statement is true or false, make sure you fully understand what it's saying. Look for keywords or phrases in the statement and match them with the information provided in the text. Misunderstanding even a part of the statement can lead to an incorrect answer.
                        </Typography>
                    </Box>

                    <Box sx={{ width: '100%', height: '124px', borderRadius: '20px', border: '2px solid #4F8AE3 ', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px', width: '488px' }}>
                            2. Pay Attention to Absolute Words: Statements that use words like "always," "never," "all," or "none" may be false if the text suggests exceptions or conditions. Absolute words require that the statement be true in every possible scenario mentioned in the text, which is often not the case. Conversely, statements with qualifying words like "some," "often," "may," or "can" are more likely to be true because they allow for exceptions.                        </Typography>
                    </Box>

                    <Box sx={{ width: '100%', height: '124px', borderRadius: '20px', border: '2px solid #4F8AE3 ', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px', width: '488px' }}>
                            3. Look for Evidence in the Text: Every true/false decision should be based on evidence found directly in the text. If a statement is true, you should be able to find information in the text that directly supports it. If it's false, either the text will contradict it, or there will be no evidence to support the statement. Avoid relying on your previous knowledge or assumptions about the topic; stick to what is explicitly stated or implied in the text.                        </Typography>
                    </Box>

                </Box>
                <Box sx={{ width: '542px', height: '124px', bgcolor: '#4F8AE3', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '38px', marginLeft: '8px' }}>
                    <Typography sx={{ fontSize: '12px', fontWeight: 700, lineHeight: '14.63px', textAlign: 'center', width: '463px'  }}>
                        Remember, practice is key to getting better at true/false reading comprehension questions. Try applying these strategies consistently as you practice, and you'll likely see improvement over time.
                    </Typography>
                </Box>
            </Box>

            <Box sx={{ width: '100%', textAlign: 'center', position: 'absolute', bottom: '9px', height: '15px' }}>
                <Typography sx={{ fontSize: '12px', fontWeight: 600 }}>78</Typography>
            </Box>
        </Stack>
    )
}

export default Page143