import Box from '@mui/material/Box'
import { Typography, Select, MenuItem, styled } from '@mui/material'
import bedroomImg from '@/assets/modalMedia/A1/unit-10/exercise6-unit-10-1.png'
import livingRoomImg from '@/assets/modalMedia/A1/unit-10/exercise6-unit-10-2.png'
import bathroomImg from '@/assets/modalMedia/A1/unit-10/exercise6-unit-10-3.png'
import kitchenImg from '@/assets/modalMedia/A1/unit-10/exercise6-unit-10-4.png'

import AudioPlayer from '@/Components/bookComponents/globals/AudioPlayer'
import audio from '@/assets/modalMedia/A1/unit-10/Unit_10_track_22.mp3'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import { useState } from 'react'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'

const formId = 'a1-u10-p3-e6'
const exerciseNum = 6
const exerciseTitle = '7.- Match the descriptions with the correct picture'

export default function BasicModal({ exercise }) {
    const [open, setOpen] = useState(false)
    const handleClose = () => setOpen(false)
    const handleClick = () => setOpen(true)
    return (
      <ModalContainer
        open={open}
        handleClick={handleClick}
        handleClose={handleClose}
        exercise={exercise}
        exerciseTitle={exerciseTitle}
        Content={Content}
        formId={formId}
        exerciseNum={exerciseNum}
      />
    )
}

export function Content() {

  const [answers, setAnswers] = useState({
    1: '',
    2: '',
    3: '',
    4: '',
	})

  const changeAnswer = (index, ans) => {
    setAnswers(prevAnswer => ({
			...prevAnswer,
			[index]: ans
		}));
	}
  return (
    <FormPostToDB
      formId={formId}
      objectAnswers={answers}
      exerciseNum={exerciseNum}
    >
      <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: '2rem',
            // paddingTop: '1rem',
            paddingBottom: '2rem',
            alignItems: 'center',
            width: '100%',
            maxWidth: {xs: 'unset', md:'90vw'},
            maxHeight: '60vh',
            overflowY: 'auto',
          }}
      >
        <Typography
            sx={{
                fontSize: '16px',
                fontWeight: '400',
                textAlign: 'left',
                width: '90%',
                marginTop:'2rem'
            }}
        >
            Match the descriptions with the correct picture
        </Typography>
        <Box
          sx={{ justifyContent: 'center', alignItems: 'center', width: '90%' }}
        >
          <Box sx={{ width: '100%', textAlign: 'center', marginBottom: '1rem' }}>
              <AudioPlayer archive={audio} />
          </Box>

          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'space-around', 
            width: '100%',
            gap: '2rem',
            flexWrap: {xs: 'wrap', md:'nowrap'},
          }}>
            <Box sx={{ 
              maxWidth: {xs: '200px', md: '150px'},
            }}>
              <StyledImg src={bedroomImg} alt="Answer 1 Image" />
              <Select
                labelId="answer1"
                id="answer1"
                value={answers[1]}
                onChange={(event) => {changeAnswer(1, event.target.value)}}
                sx={{ width: '100%', minWidth: 'unset'}}
              >
                <MenuItem value={'1. Kitchen'}>1. Kitchen</MenuItem>
                <MenuItem value={'2. Bedroom'}>2. Bedroom</MenuItem>
                <MenuItem value={'3. Living Room'}>3. Living Room</MenuItem>
                <MenuItem value={'4. Bathroom'}>4. Bathroom</MenuItem>
              </Select>
            </Box>  

            <Box sx={{ 
              maxWidth: {xs: '200px', md: '150px'},
            }}>
              <StyledImg src={livingRoomImg} alt="Answer 2 Image" />
              <Select
                labelId="answer2"
                id="answer2"
                value={answers[2]}
                onChange={(event) => {changeAnswer(2, event.target.value)}}
                sx={{ width: '100%', minWidth: 'unset'}}
              >
                <MenuItem value={'1. Kitchen'}>1. Kitchen</MenuItem>
                <MenuItem value={'2. Bedroom'}>2. Bedroom</MenuItem>
                <MenuItem value={'3. Living Room'}>3. Living Room</MenuItem>
                <MenuItem value={'4. Bathroom'}>4. Bathroom</MenuItem>
              </Select>
            </Box>  

            <Box sx={{ 
              maxWidth: {xs: '200px', md: '150px'},
            }}>
              <StyledImg src={bathroomImg} alt="Answer 3 Image" />
              <Select
                labelId="answer3"
                id="answer3"
                value={answers[3]}
                onChange={(event) => {changeAnswer(3, event.target.value)}}
                sx={{ width: '100%', minWidth: 'unset'}}
              >
                <MenuItem value={'1. Kitchen'}>1. Kitchen</MenuItem>
                <MenuItem value={'2. Bedroom'}>2. Bedroom</MenuItem>
                <MenuItem value={'3. Living Room'}>3. Living Room</MenuItem>
                <MenuItem value={'4. Bathroom'}>4. Bathroom</MenuItem>
              </Select>
            </Box>  

            {/* <Box sx={{ width: '150px' }}> */}
            <Box sx={{ 
              maxWidth: {xs: '200px', md: '150px'},
            }}>
              <StyledImg src={kitchenImg} alt="Answer 4 Image" />
              <Select
                labelId="answer4"
                id="answer4"
                value={answers[4]}
                onChange={(event) => {changeAnswer(4, event.target.value)}}
                sx={{ width: '100%', minWidth: 'unset'}}
              >
                <MenuItem value={'1. Kitchen'}>1. Kitchen</MenuItem>
                <MenuItem value={'2. Bedroom'}>2. Bedroom</MenuItem>
                <MenuItem value={'3. Living Room'}>3. Living Room</MenuItem>
                <MenuItem value={'4. Bathroom'}>4. Bathroom</MenuItem>
              </Select>
            </Box>  
          </Box>

          {/* <Box sx={{ display: 'flex', justifyContent: 'space-around', width: '75%' }}>
              <TextField variant="outlined" size="small" sx={{ width: '100px' }} />
              <TextField variant="outlined" size="small" sx={{ width: '100px' }} />
              <TextField variant="outlined" size="small" sx={{ width: '100px' }} />
              <TextField variant="outlined" size="small" sx={{ width: '100px' }} />
          </Box> */}
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'center', width: '75%', gap: '2rem'}}>
            <Typography variant="body1">1. Kitchen</Typography>
            <Typography variant="body1">2. Bedroom</Typography>
            <Typography variant="body1">3. Living Room</Typography>
            <Typography variant="body1">4. Bathroom</Typography>
        </Box>
      </Box>
    </FormPostToDB>
  )
}

const StyledImg = styled('img')(({ theme }) => ({
    width: '100%',
}))