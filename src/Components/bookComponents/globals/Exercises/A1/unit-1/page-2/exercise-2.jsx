import * as React from 'react'
import { 
	Box, 
	Typography, 
	Grid, 
	Card, 
	CardMedia, 
	CardContent, 
	FormControl, 
	RadioGroup, 
	FormControlLabel, 
	Radio,
	Button,
	useMediaQuery
  } from '@mui/material';
import img1 from '@/assets/modalMedia/A1/unit-1/exercise2/img1.webp'
import img2 from '@/assets/modalMedia/A1/unit-1/exercise2/img2.webp'
import img3 from '@/assets/modalMedia/A1/unit-1/exercise2/img3.webp'
import img4 from '@/assets/modalMedia/A1/unit-1/exercise2/img4.webp'
import img5 from '@/assets/modalMedia/A1/unit-1/exercise2/img5.webp'
import ModalContainer from '@/Components/ModalExercises/ModalContainer';
import { useState } from 'react'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB';


const formId = 'a1-u1-p2-e2';
const exerciseNum = 2;
const exerciseTitle = '2.- Vocabulary exercise';

export default function BasicModal({ exercise }) {
	
	const [open, setOpen] = React.useState(false)
	const handleClose = () => setOpen(false)
	const handleClick = () => setOpen(true)
	return (
		<>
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
	</>
	)
}

export function Content() {
  const greetings = [
    {
      image: img1,
      text: 'Good evening',
      options: ['Morning', 'Evening']
    },
    {
      image: img2,
      text: 'Hello, how are you?',
      options: ['Anytime', 'Night']
    },
    {
      image: img3,
      text: 'Good afternoon, it\'s nice to see you.',
      options: ['Afternoon', 'Anytime']
    },
    {
      image: img4,
      text: 'Have a good night, see you tomorrow.',
      options: ['Night', 'Evening']
    },
    {
      image: img5,
      text: 'Take care, good night!',
      options: ['Night', 'Evening']
    }
  ];

  const [answers, setAnswers] = useState({});


  const handleSelect = (index, option) => {
    setAnswers({ ...answers, [index]: option });
  };

  return (
    <FormPostToDB 
      formId={formId}
      exerciseNum={exerciseNum}
      objectAnswers={answers}
      isScrollYNeeded={true}
    >
      <Typography
        fontSize={{ xs: '1.5rem', sm: '2.5rem', md: '16px' }}
        fontWeight={500}
        align="flex-start"
      >
        Match Greetings with intention
      </Typography>
      <Box sx={{ padding: 'unset' }}>
        <form>
          <Grid
            container
            spacing={2}
            justifyContent="space-around"
			padding={'unset'}
          >
            {greetings.map((greeting, index) => (
              <Grid
                item
                xs={12}
                sm={6}
                md={5}
                key={index}
              >
                <Card sx={{ textAlign: 'center', borderColor: 'black' }}>
                  <img
                    width="xs:100%"
                    height="xs:100%"
                    src={greeting.image}
                    alt={greeting.text}
                  />
                  <CardContent>
                    <Typography gutterBottom variant="subtitle1">
                      {`${index + 1}. ${greeting.text}`}
                    </Typography>
                    {greeting.options.map((option) => (
                      <Box
                        key={option}
                        onClick={() => handleSelect(index, option)}
                        sx={{
                          flex: 1,
                          padding: '10px',
                          cursor: 'pointer',
                          textAlign: 'center',
                          color:
                            answers[index] === option ? 'blue' : 'inherit',
                          fontWeight:
                            answers[index] === option ? 'bold' : 'normal',
                          '&:hover': {
                            color: 'blue',
                          },
                        }}
                      >
                        {option}
                      </Box>
                    ))}
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </form>
      </Box>
      </FormPostToDB>
  );
}

