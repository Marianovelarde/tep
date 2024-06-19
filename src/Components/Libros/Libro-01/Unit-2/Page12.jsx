import { Box, Stack, Typography } from '@mui/material'
import React from 'react'
import imagen1 from '../../../../assets/imgBookPages/page12_1.png'
import imagen2 from '../../../../assets/imgBookPages/page12_2.png'

const Page12 = () => {
    return (
        <Stack sx={{ width: '630px', height: '842px', border: 1, paddingTop: '31px', paddingX: '27px', display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>

            <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column' }}>

                <Box component='div' sx={{ width: '100%', minHeight: '51px', borderRadius: '20px', bgcolor: '#D9E8FF', display: 'flex', alignItems: 'center' }}>
                    <Typography sx={{ ml: '33px', fontWeight: 700, fontSize: '20px', color: '#164773' }}>
                        6. Possessions and Common Objects
                    </Typography>
                </Box>

                <Box sx={{ minWidth: '576px', height: '346px', display: 'flex', mt: '21px' }}>

                    <Box sx={{ width: '100%', height: '100%' }}>
                        <Box sx={{ width: '100%', height: '39px', display: 'flex', gap: '10px', paddingLeft: '5px' }}>
                            <img style={{ width: '27px', height: '28px' }} src="" alt="" />
                            <Typography sx={{ fontSize: '12px', fontWeight: 600, width: '307px' }}>
                                Vocabulary Exercise: Identify Common personal Objects in a classroom and office
                            </Typography>
                        </Box>
                        <Typography sx={{ fontSize: '12px', fontWeight: 400, width: '323px', height: '62px', mt: '13px', paddingLeft: '2px' }}>
                            Place each word under either "Office Objects" or "Classroom Objects". Some words may fit into  both categories.
                        </Typography>
                        <Box sx={{ display: 'flex', width: '100%', justifyContent: 'start' }}>
                            <Stack sx={{ width: '50%', height: 'auto', display: 'flex' }}>
                                <ol style={{ fontWeight: 600, fontSize: '12px', width: '100%', paddingLeft: '15px', display: 'flex', flexDirection: 'column', gap: '14.63px' }}>
                                    <li> <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px' }}>Stapler</Typography></li>
                                    <li> <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px' }}>Blackboard</Typography></li>
                                    <li> <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px' }}>Desk</Typography></li>
                                    <li> <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px' }}>Printer</Typography></li>
                                    <li> <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px' }}>Pencil</Typography></li>
                                    <li> <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px' }}>Whiteboard Marker</Typography></li>
                                    <li> <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px' }}>Computer</Typography></li>
                                </ol>
                            </Stack>
                            <Stack sx={{ width: '50%' }}>
                                <ol start='8' style={{ fontWeight: 600, fontSize: '12px', width: '100%', paddingLeft: '15px', display: 'flex', flexDirection: 'column', gap: '14.63px', marginTop: 0 }}>
                                    <li> <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px' }}>Globe</Typography></li>
                                    <li> <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px' }}>Scissors</Typography></li>
                                    <li> <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px' }}>Calculator</Typography></li>
                                    <li> <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px' }}>Bookshelf</Typography></li>
                                    <li> <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px' }}>Eraser</Typography></li>
                                    <li> <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px' }}>Notebook</Typography></li>
                                    <li> <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px' }}>Projector</Typography></li>
                                    <li> <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px' }}>Paper Clips</Typography></li>
                                </ol>
                            </Stack>
                        </Box>
                    </Box>

                    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                        <img style={{ width: '218px', height: '158px' }} src={imagen1} alt="" />
                        <img style={{ width: '218px', height: '158px' }} src={imagen2} alt="" />
                    </Box>

                </Box>

            </Box>

            <table style={{ width: '560px', height: '240px', border: '1px solid #164773', borderCollapse: 'collapse', position: 'absolute', top: '506px' }}>
                <tr>
                    <th style={{ width: '50%', height: '16.6%', border: '1px solid #8988AA', backgroundColor: '#164773', color: '#FFFFFF', fontWeight: 700, fontsize: '14px', fontFamily: "Montserrat", textAlign: 'start', paddingLeft: '10px',borderRadius:'4px, 0px, 0px, 0px'}}>Office objects</th>
                    <th style={{ width: '50%', height: '16.6%', border: '1px solid #8988AA', backgroundColor: '#164773', color: '#FFFFFF', fontWeight: 700, fontsize: '14px', fontFamily: "Montserrat", textAlign: 'start', paddingLeft: '10px',borderRadius:'0px, 4px, 0px, 0px'}}>Classroom objects</th>
                </tr>
                <tr>
                    <td style={{ width: '50%', height: '16.6%', border: '1px solid #164773' }}></td>
                    <td style={{ width: '50%', height: '16.6%', border: '1px solid #164773' }}></td>
                </tr>
                <tr>
                    <td style={{ width: '50%', height: '16.6%', border: '1px solid #164773' }}></td>
                    <td style={{ width: '50%', height: '16.6%', border: '1px solid #164773' }}></td>
                </tr>
                <tr>
                    <td style={{ width: '50%', height: '16.6%', border: '1px solid #164773' }}></td>
                    <td style={{ width: '50%', height: '16.6%', border: '1px solid #164773' }}></td>
                </tr>
                <tr>
                    <td style={{ width: '50%', height: '16.6%', border: '1px solid #164773' }}></td>
                    <td style={{ width: '50%', height: '16.6%', border: '1px solid #164773' }}></td>
                </tr>
                <tr>
                    <td style={{ width: '50%', height: '16.6%', border: '1px solid #164773',borderRadius:'0px, 0px, 0px, 4px' }}></td>
                    <td style={{ width: '50%', height: '16.6%', border: '1px solid #164773',borderRadius:'0px, 0px, 4px, 0px' }}></td>
                </tr>

            </table>

            <Typography sx={{ fontsize: '12px', fontWeight: 600, lineHeight: '14.63px', position: 'absolute', bottom: '15px' }}>
                16
            </Typography>
        </Stack>
    )
}

export default Page12