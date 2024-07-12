import { Box, Stack, Typography } from '@mui/material'
import imagen1 from '../../../../assets/imgBookPages/page154_1.png'
import imagen2 from '../../../../assets/imgBookPages/page154_2.png'
import imagen3 from '../../../../assets/imgBookPages/page154_3.png'
import imagen4 from '../../../../assets/imgBookPages/page154_4.png'
import imagen5 from '../../../../assets/imgBookPages/page154_5.png'
import imagen6 from '../../../../assets/imgBookPages/page154_6.png'
import imagen7 from '../../../../assets/imgBookPages/page154_7.png'
import imagen8 from '../../../../assets/imgBookPages/page154_8.png'



export default function Page126() {
    return (
        <Stack sx={{ width: '630px', height: '842px', border: 1, position: 'relative' }}>

            <Box sx={{ marginLeft: "40px" }}>
                <h3 className="blueTitleWBG" style={{ display: "inline-block", marginTop: "43px", padding: "8px 0px 8px 30px", width: "160px", fontSize: "20px" }}>
                    1.- Speak up!
                </h3>
                <Box sx={{ display: "flex", flexDirection: "column", gap: "10px", width: "534px" }}>
                    <p style={{ fontSize: "12px", }}>
                        Speak up! Let’s talk about people’s life’s
                    </p>

                    <li className='bold' style={{ fontSize: "12px", marginLeft:"8px"}}>What do you think the people are doing in these pictures?</li>

                    <p style={{ fontSize: "12px", }}>
                        Get in pairs and discuss.
                    </p>
                </Box>
                <Box sx={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "372px", width: "530px" }} style={{ marginTop: "23px" }}>
                    <Box sx={{ display: "flex", flexDirection: "row", gap: "14px" }}>
                        <img
                            src={imagen1}
                            alt=""
                            style={{ width: "1fr", objectFit: "cover" }}
                        />
                        <img
                            src={imagen2}
                            alt=""
                            style={{ width: "1fr", objectFit: "cover" }}
                        />
                        <img
                            src={imagen3}
                            alt=""
                            style={{ width: "1fr", objectFit: "cover" }}
                        />
                    </Box>
                    <Box sx={{ display: "flex", flexDirection: "row", gap: "14px", marginTop: "17px" }}>
                        <img
                            src={imagen4}
                            alt=""
                            style={{ width: "1fr", objectFit: "cover" }}
                        />
                        <img
                            src={imagen5}
                            alt=""
                            style={{ width: "1fr", objectFit: "cover" }}
                        />
                        <img
                            src={imagen6}
                            alt=""
                            style={{ width: "1fr", objectFit: "cover" }}
                        />
                    </Box>
                    <Box sx={{ display: "flex", flexDirection: "row", gap: "14px", marginTop: "17px" }}>
                        <img
                            src={imagen7}
                            alt=""
                            style={{ width: "50%", objectFit: "cover" }}
                        />
                        <img
                            src={imagen8}
                            alt=""
                            style={{ width: "50%", objectFit: "cover" }}
                        />
                    </Box>


                </Box>
            </Box>
            <Box sx={{ width: '100%', textAlign: 'center', position: 'absolute', bottom: '9px', height: '15px' }}>
                <Typography sx={{ fontSize: '12px', fontWeight: 600 }}>109</Typography>
            </Box>
        </Stack>
    )
}
