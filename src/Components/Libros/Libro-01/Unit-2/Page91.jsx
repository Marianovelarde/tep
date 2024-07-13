import { Stack, Typography, useMediaQuery, useTheme } from '@mui/material'
import ImgApple from '../../../../assets/ImgLibro1/Unit-2/ImgApple.png'
import ImgCat from '../../../../assets/ImgLibro1/Unit-2/ImgCat.png'
import ImgDog from '../../../../assets/ImgLibro1/Unit-2/ImgDog.png'
import ImgChair from  '../../../../assets/ImgLibro1/Unit-2/ImgChair.png'


export default function Page91  () {

    const theme = useTheme()
    const md =useMediaQuery(theme.breakpoints.down('md'))
    const xs =useMediaQuery(theme.breakpoints.down('sm'))

  return (
     <Stack
    sx={{
      m: "35px auto",
      minWidth: "800px",
      border: "1px solid lightgray",
      p: "35px 0px 5px",
      maxWidth: md ? "100%" : "1400px",
    }}
  >
<Stack sx={{m:'0px auto 25px'}}>
    <Typography sx={{color:'#164773',fontSize:'25px',fontWeight:800}}>REAL-LIFE ENGLISH</Typography>
</Stack>

    <Stack
      sx={{
        bgcolor: "#D9E8FF",
        borderRadius: "50px",
        width: md ? "90%" : "90%",
        height: "50px",
        p: "10px",
        m:'0px auto ',
      }}
    >
      <Typography
        sx={{
          fontSize: "25px",
          m: "5px 50px",
          color: "#164773",
          fontWeight: 800,
        }}
      >
        DESCRIBING A PHOTO: SAYING WHERE THINGS ARE
      </Typography>
    </Stack>
     
     <Stack sx={{display:'flex',flexDirection:'row',m:'35px'}}>
        <Typography sx={{fontWeight:700,fontSize:'20px',ml:'50px'}} > 
            1. Start with Basic Prepositions:
        </Typography>
        <Typography sx={{fontWeight:400,fontSize:'20px',ml:'15px'}}>
        Focus on easy-to-understand prepositions like: 
        </Typography>
     </Stack>
     
     <Stack sx={{display:'flex',flexDirection:'row',justifyContent:'space-evenly'}}>
        
        <Stack sx={{p:'10px',mr:'25px'}}>
            <img  src={ImgApple} alt='foto1' style={{width:'450px'}} />
            <Typography sx={{fontSize:'20px',fontWeight:400,m:'25px 0px',width:'410px'}}><strong>• "On":</strong> Something is on top of something else</Typography>
        <Stack
            sx={{
              border: '3px solid #00C938',
              height: '60px',
              justifyContent: 'center',
              borderRadius: '50px',
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              px: 2,
              width: xs ? '100%' : '400px'
            }}
          >
            <Typography sx={{ fontWeight: 'bold', mr: 1, fontSize: xs ? '16px' : '20px' }}>Example:</Typography>
            <Typography sx={{  fontSize: xs ? '16px' : '18px', fontWeight: 600 }}>"The book is on the table"</Typography>
          </Stack>
        </Stack>

          <Stack sx={{p:'10px',ml:'25px'}}>
            <img  src={ImgCat} alt='foto1' style={{width:'450px'}} />
            <Typography sx={{fontSize:'20px',fontWeight:400,m:'25px 0px',width:'410px'}}><strong>• "In":</strong> Something is inside something else.</Typography>
        <Stack
            sx={{
              border: '3px solid #00C938',
              height: '60px',
              justifyContent: 'center',
              borderRadius: '50px',
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              px: 2,
              width: xs ? '100%' : '400px'
            }}
          >
            <Typography sx={{ fontWeight: 'bold', mr: 1, fontSize: xs ? '16px' : '20px' }}>Example:</Typography>
            <Typography sx={{  fontSize: xs ? '16px' : '18px', fontWeight: 600 }}>"The cat is in the box"</Typography>
          </Stack>
        </Stack>
     </Stack>


     <Stack sx={{display:'flex',flexDirection:'row',mt:'40px',justifyContent:'space-evenly'}}>
        
        <Stack sx={{p:'10px',mr:'25px'}}>
            <img  src={ImgDog} alt='foto1' style={{width:'450px'}} />
            <Typography sx={{fontSize:'20px',fontWeight:400,m:'25px 0px',width:'410px'}}><strong>• "Under":</strong> Something is below something else.</Typography>
        <Stack
            sx={{
              border: '3px solid #00C938',
              height: '60px',
              justifyContent: 'center',
              borderRadius: '50px',
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              px: 2,
              width: xs ? '100%' : '400px'
            }}
          >
            <Typography sx={{ fontWeight: 'bold', mr: 1, fontSize: xs ? '16px' : '20px' }}>Example:</Typography>
            <Typography sx={{  fontSize: xs ? '16px' : '18px', fontWeight: 600 }}>"The dog is under the table"</Typography>
          </Stack>
        </Stack>
          <Stack sx={{p:'10px',ml:'25px'}}>
            <img  src={ImgChair} alt='foto1' style={{width:'450px'}} />
            <Typography sx={{fontSize:'20px',fontWeight:400,m:'25px 0px',width:'410px'}}><strong>• "Next to":</strong> Something is beside something else</Typography>
        <Stack
            sx={{
              border: '3px solid #00C938',
              height: '60px',
              justifyContent: 'center',
              borderRadius: '50px',
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              px: 2,
              width: xs ? '100%' : '400px'
            }}
          >
            <Typography sx={{ fontWeight: 'bold', mr: 1, fontSize: xs ? '16px' : '20px' }}>Example:</Typography>
            <Typography sx={{  fontSize: xs ? '16px' : '18px', fontWeight: 600 }}>"The chair is next to the door"</Typography>
          </Stack>
        </Stack>
     </Stack>
     <Stack sx={{width:'90%',m:'35px auto'}}>

        <Typography sx={{m:'15px 40px',fontSize:'18px',fontWeight:400}}><strong>2. Use Simple Sentences:</strong> Keep sentences short and clear</Typography>
        <Typography sx={{m:'0px 40px',fontSize:'18px',fontWeight:400}} >Example: "The lamp is on the table"</Typography>
        <Typography sx={{m:'15px 40px',fontSize:'18px',fontWeight:400}}><strong>3. Describe Obvious Things</strong> Focus on the most noticeable objects in the photo.</Typography>
        <Typography sx={{m:'15px 40px',fontSize:'18px',fontWeight:400}}><strong>4. Avoid Complex Realationships:</strong>  At this level, it's better to avoid complicated spatial  descriptions like <strong>"across from" </strong> or <strong>"between".</strong> </Typography>
        <Typography sx={{m:'15px 40px',fontSize:'18px',fontWeight:400}}><strong>5. Practice with Familiar Objects:</strong> Use objects and settings that are familiar to the learner.</Typography>
     </Stack>
  <Stack>
    <Typography sx={{m:'55px auto 10px',fontSize:'18px',fontWeight:700}}>20</Typography>
  </Stack>

    </Stack>
  )
}