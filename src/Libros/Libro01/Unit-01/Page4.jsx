import { Stack, Typography, useMediaQuery ,useTheme} from '@mui/material'
import ImgPage4 from '../../assets/ImgLibro1/Unit1/ImgPage4.png'


export default function Page4  ()  {

const theme =useTheme()
const md = useMediaQuery(theme.breakpoints.down('md'))

  return (
    <Stack sx={{ m:'35px auto', minWidth: '700px', border: '1px solid lightgray', p: '35px 35px 10px',maxWidth:'1200px' }}>
       
    </Stack>
  )
}
