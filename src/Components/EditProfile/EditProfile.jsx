import { Avatar, Box, Divider, Stack, Typography } from '@mui/material'
import React from 'react'
import ImgAvatar from '../chatWindow/Avatar'
import InputChangesProfile from './InputChangesProfile'

export default function EditProfile () {
  return (
    <Box>
        <Stack sx={{
            alignItems:'center'
        }} >
            <Typography component='h1'
            sx={{
                width:'350px',
                height:'48px',
                fontSize:'30px',
                fontWeight:'700',
                fontFamily:'inter',
                color:'#1f2633',
                marginLeft:'30px',
                lineHeight:'48px'
                
            }}
            >Información general</Typography>
            <Typography component='h2'
            sx={{width:'360px',
                heigth:'16px',
                color:'#484964',
                fontSize:'20px',
                fontFamily:'inter',
                lineHeigth:'16px'
            }}
            
            >Mantén tu información actualizada</Typography>
            <Stack>
                <Divider  sx={{
                width:'1468px',
                color:'1px solid grey',
                margin:'15px'

                }} /></Stack>
        </Stack>
        <Stack sx={{
            alignItems:'center',
            

        }} >
            <Box sx={{
                alignItems:'center',
                padding:'10px'
            }}>

            <Typography component='h2'
            sx={{
                width:'151px',
                fontSize:'20px',
                margin:'20px auto'
            }}>Profile Picture</Typography>
            <Stack>
            <Avatar  src={ImgAvatar} sx={{
               margin: '30px auto'

            }} />
            </Stack>
            <Stack>
                <Typography
                sx={{
                    fontSize:'16px',
                    fontFamily:'inter',
                    fontWeight:'600',
                   
                    marginleft:' 15px ',heigth:'22px'
                }}
                > Nombre de usuario</Typography>
                <Typography sx={{
                    fontSize:'14px',
                    fontFamily:'inter',
                    fontWeight:'400',
                    lineHeight:'19px',
                    width:'71px',
                    margin:'5px auto',
                }} > Estudiante</Typography>
            </Stack>
            
                </Box>
        </Stack>

        <Stack sx={{alignItems:'center'}}>
            <InputChangesProfile/>
        </Stack>





    </Box>
  )
}
