import { useState } from 'react';
import { Button, Stack, Box, Typography, useMediaQuery } from '@mui/material';
import AudioPlayer from '@/Components/bookComponents/globals/AudioPlayer';
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB';
import ModalContainer from '@/Components/ModalExercises/ModalContainer';
import audio from '@/assets/modalMedia/A1/unit-4/audios/A1_Unit_4_Modal_15.mp3';
import { ModalStyle } from '../../../ModalStyle';
import { Colors } from '@/utils/Colors';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import CheckBoxIcon from '@mui/icons-material/CheckBox';

const formId = 'a1-u4-p7-e15';
const exerciseNum = 15;
const exerciseTitle = '15.- Ask and talk about photos';

const questions = [
  "Making pancakes for breakfast",
  "Going for a swim at the local pool",
  "Riding bikes in the park",
  "Having a picnic",
  "Watching a comedy movie together",
  "Helping Grandma in her garden",
  "Preparing sandwiches for a picnic",
  "Playing basketball",
  "Going shopping at the mall",
  "Attending a music concert",
  "Baking cookies together",
  "Reading books in the library",
  "Going on a hiking trip",
  "Visiting a museum",
  "Visiting the zoo",
];

const answeredInOrder = [
  'Making pancakes for breakfast',
  'Riding bikes in the park',
  'Having a picnic',
  'Preparing sandwiches for a picnic',
  'Watching a comedy movie together',
  'Helping Grandma in her garden'
];

export default function BasicModal({ exercise }) {
    const [open, setOpen] = useState(false);
    const handleClose = () => setOpen(false);
    const handleClick = () => setOpen(true);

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
            sx={{ overflow: 'hidden' }}
        />
    );
}

function Content() {
    const [answers, setAnswers] = useState({
        1: '',
        2: '',
        3: '',
        4: '',
        5: '',
        6: '',
        7: '',
        8: '',
        9: '',
        10: '',
        11: '',
        12: '',
        13: '',
        14: '',
        15: '',
    });

    const [selectedAnswers, setSelectedAnswers] = useState([]);

    const isSmallScreen = useMediaQuery((theme) => theme.breakpoints.down('sm'));

    const toggleAnswer = (phrase) => {
        if (!selectedAnswers.includes(phrase)) {
        
            if (selectedAnswers.length < answeredInOrder.length && answeredInOrder[selectedAnswers.length] === phrase) {
                setSelectedAnswers((prev) => [...prev, phrase]);
                setAnswers((prev) => ({
                    ...prev,
                    [selectedAnswers.length + 1]: phrase 
                }));
            } 
        } else {
           
            const updatedAnswers = selectedAnswers.filter(item => item !== phrase);
            setSelectedAnswers(updatedAnswers);
            const newAnswers = { ...answers };
            const index = selectedAnswers.indexOf(phrase) + 1;
            delete newAnswers[index]; 
            setAnswers(newAnswers);
        }
    };

    return (
        <Stack sx={ModalStyle.stackContainerScroll}>
            <Typography variant='body2' sx={{ mb: 1 }}>
                Listen to the following conversations. What are some of the activities
                the Perez family does together on weekends? Tick the words and phrases
                in the order they are mentioned.
            </Typography>
            <Box
                sx={{
                    width: '100%',
                    display: 'flex',
                    justifyContent: 'center',
                    marginBottom: '1rem',
                }}
            >
                <AudioPlayer archive={audio} />
            </Box>

            <FormPostToDB
                formId={formId}
                objectAnswers={answers}
                exerciseNum={exerciseNum}
            >
                <Stack
                    direction='column'
                    sx={{
                        width: '100%',
                        alignItems: 'center',
                        alignSelf: 'center',
                        gap: '0.5rem',
                    }}
                >
                    <Stack
                        direction='row'
                        sx={{
                            width: '100%',
                            display: 'grid',
                            gridTemplateColumns: isSmallScreen ? '1fr' : 'repeat(2, 1fr)', 
                            gap: '0.2rem',
                        }}
                    >
                        {questions.map((phrase, index) => (
                            <Button
                                key={index}
                                variant='text'
                                sx={{
                                    justifyContent: 'flex-start',
                                    alignItems: 'center',
                                    width: '100%',
                                    fontSize: '0.875rem',
                                    height: 'auto', 
                                    textAlign: 'left',
                                    gap: '1rem',
                                    padding: '0.5rem', 
                                }}
                                onClick={() => toggleAnswer(phrase)}
                            >
                                {selectedAnswers.includes(phrase) ? (
                                    <CheckBoxIcon sx={{ color: Colors.bookA2Square.blue }} />
                                ) : (
                                    <CheckBoxOutlineBlankIcon
                                        sx={{ color: Colors.bookA2Square.blue }}
                                    />
                                )}
                         
                                <span style={{ display: 'none' }}>{index + 1}. </span>
                                <Typography
                                    variant='body2'
                                    sx={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'flex-start',
                                    }}
                                >
                                    {phrase}
                                </Typography>
                            </Button>
                        ))}
                    </Stack>
                </Stack>
            </FormPostToDB>
        </Stack>
    );
}
