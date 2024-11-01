import Box from '@mui/material/Box'
import { Colors } from '@/utils/Colors'
import { Typography, Button, Stack } from '@mui/material'
import { useState } from 'react'
import { useMediaQuery } from '@mui/material'
import ejercicio5 from '@/assets/modalMedia/A1/unit-10/exercise5-unit-10.png'
import AudioPlayer from '@/Components/bookComponents/globals/AudioPlayer'
import audio from '@/assets/modalMedia/A1/unit-10/Unit_10_track_22.mp3'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'

const formId = 'a1-u10-p3-e5'
const exerciseNum = 5
const exerciseTitle = '6.- Listening'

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
	const questions = {
		1: 'Tom has a big table in his kitchen.',
		2: 'Tom loves cooking in his kitchen.',
		3: 'Sarah has one bedside table in her bedroom.',
		4: 'Sarah has a desk for studying in her bedroom.',
		5: 'Alex has a TV in the living room.',
		6: 'Alex has a piano in the living room.',
		7: 'Lisa’s bathroom does not have a shower.',
		8: 'There is a mirror above the sink in Lisa’s bathroom.',
	}

	const [answers, setAnswers] = useState({
		1: null,
		2: null,
		3: null,
		4: null,
		5: null,
		6: null,
	})

	
	const isSmallScreen = useMediaQuery('(max-width:600px)')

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
          paddingTop: '1rem',
          paddingBottom: '2rem',
          alignItems: 'center',
          maxWidth: {xs: 'unset', md:'90vw'},
          maxHeight: '60vh',
          overflowY: 'auto',
        }}
      >
        <Typography
          sx={{
            fontWeight: '400',
            width: '75%',
            paddingBottom: '2rem',
          }}
        >
          Based on the Listening please mark true or false
        </Typography>
        <Box
          sx={{ justifyContent: 'center', alignItems: 'center', width: '75%' }}
        >
          <Box sx={{ display: 'flex', justifyContent: 'center' }}>
            <Box
              sx={{ width: '100%', height: isSmallScreen ? 'auto' : '10rem', marginBottom: '0.8rem' }}
              component='img'
              src={ejercicio5}
              alt='exercise 6'
            />
          </Box>
          <AudioPlayer archive={audio} />
        </Box>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            width: '70%',
            gap: '1rem',
          }}
        >
            {Object.entries(questions).map(([questionNumber, questionText]) => (
              <Stack
                key={questionNumber}
                sx={{
                  display: 'flex',
                  flexDirection: isSmallScreen ? 'column' : 'row', 
                  alignItems: isSmallScreen ? 'flex-start' : 'center', 
                  justifyContent: 'space-between',
                  marginBottom: '1rem',
                  gap: isSmallScreen ? '1rem' : '0', 
                }}
              >
                <Typography
                  sx={{ fontSize: '15px', fontWeight: '400', gap: '2rem' }}
                >
                  <b>{questionNumber}.</b> {questionText}
                </Typography>

                <Box sx={{ display: 'flex', gap: '1rem' }}>
                  <Button
                    variant='contained'
                    color='success'
                    sx={{
                      backgroundColor:
                        answers[questionNumber] === true
                          ? Colors.bookA2Square.blue
                          : Colors.options.true,
                      padding: '0.2rem 0.4rem',
                      fontSize: '0.7rem',
                      '&:focus': {
                        backgroundColor: Colors.bookA2Square.blue,
                      },
                    }}
                    onClick={() => changeAnswer(questionNumber, true)}
                  >
                    True
                  </Button>
                  <Button
                    variant='contained'
                    color='error'
                    sx={{
                      backgroundColor:
                        answers[questionNumber] === false
                          ? Colors.bookA2Square.blue
                          : Colors.options.false,
                      padding: '0.2rem 0.4rem',
                      fontSize: '0.7rem',
                      '&:focus': {
                        backgroundColor: Colors.bookA2Square.blue,
                      },
                    }}
                    onClick={() => changeAnswer(questionNumber, false)}
                  >
                    False
                  </Button>
                </Box>
              </Stack>
            ))}
        </Box>
      </Box>
    </FormPostToDB>
	)
}
