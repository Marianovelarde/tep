import { useState } from 'react';
import ModalContainer from '@/Components/ModalExercises/ModalContainer';
import { Stack, TextField, Box, Button, useMediaQuery } from '@mui/material';
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB';
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal';
import useInput from '../../../useInput';
import { ModalStyle } from '../../../ModalStyle';

const formId = 'a1-u6-p4-e10'; 
const exerciseNum = 10;
const exerciseTitle = '10.- Vocabulary exercise: Action verbs'; 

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
        />
    );
}

const Content = () => {
    
    const items = {
        1: 'write.png',
        2: 'dance.png',
        3: 'stand.png',
        4: 'sit.png',
        5: 'sleep.png',
        6: 'read.png',
        7: 'eat.png',
        8: 'jump.png',
        9: 'swim.png',
        10: 'run.png',
    };

    
    const initialOptions = [
        'Eat',
        'Run',
        'Read',
        'Write',
        'Jump',
        'Swim',
        'Sit',
        'Stand',
        'Sleep',
        'Dance',
    ];

    
    const answersList = {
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
    };
    const [answers, changeAnswers] = useInput({ answersList });

    const isSmallScreen = useMediaQuery((theme) => theme.breakpoints.down('sm'));

    
    const [draggedOption, setDraggedOption] = useState('');
    const [options, setOptions] = useState(initialOptions); 

    
    const handleDragStart = (option) => {
        setDraggedOption(option);
    };

    
    const handleClearAnswer = (index) => {
        const answer = answers[index];
        changeAnswers(index, ''); 
        if (answer) {
            setOptions((prevOptions) => [...prevOptions, answer]); 
        }
    };

    const handleFieldDrop = (index) => {
        if (draggedOption) {
            const previousAnswer = answers[index]; 
            changeAnswers(index, draggedOption); 

            
            if (previousAnswer) {
                setOptions((prevOptions) => [...prevOptions, previousAnswer]);
            }

          
            setOptions((prevOptions) =>
                prevOptions.filter((option) => option !== draggedOption),
            );
        }
        setDraggedOption('');
    };

    
    const handleTouchStart = (option) => {
        setDraggedOption(option);
    };

    // Manejar el evento de soltar en el TextField para opciones táctiles
    const handleTouchEnd = (index) => {
        handleFieldDrop(index);
        setDraggedOption(''); 
    };

    return (
        <Stack
            spacing={2}
            overflowY='auto'
            sx={{
                ...ModalStyle.stackContainer,
                height: isSmallScreen ? '70vh' : 'auto',
                overflow: 'auto',
                maxHeight: '90vh',
                padding: '1rem',
            }}
        >
            <ParagraphModal>Match the verbs with the pictures</ParagraphModal>

            <FormPostToDB
                formId={formId}
                objectAnswers={answers}
                exerciseNum={exerciseNum}
            >
                {/* imágenes y TextFields */}
                <Box
                    display='grid'
                    gridTemplateColumns={
                        isSmallScreen ? 'repeat(4, 1fr)' : 'repeat(5, 1fr)'
                    }
                    gap={2}
                >
                    {Object.keys(items).map((key) => (
                        <Box
                            key={key}
                            sx={{
                                textAlign: 'center',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                            }}
                        >
                            <img
                                src={`/modals/unit-6/${items[key]}`}
                                alt={items[key]}
                                style={{
                                    width: isSmallScreen ? '75px' : '100px',
                                    height: isSmallScreen ? '70px' : '100px',
                                }}
                            />
                            <TextField
                                variant='standard'
                                value={answers[key]}
                                onDrop={() => handleFieldDrop(key)}
                                onDragOver={(e) => e.preventDefault()}
                                onTouchEnd={() => handleTouchEnd(key)} 
                                sx={{
                                    marginTop: '1rem',
                                    width: isSmallScreen ? '80%' : '65%',
                                }}
                                onChange={() => handleClearAnswer(key)} 
                            />
                        </Box>
                    ))}
                </Box>

                {/* Lista de opciones */}
                <Box
                    display='grid'
                    gridTemplateColumns={
                        isSmallScreen ? 'repeat(4, 1fr)' : 'repeat(6, 1fr)'
                    }
                    gap={isSmallScreen ? 0.5 : 2}
                    sx={{ marginTop: isSmallScreen ? '1.2rem' : '2rem' }}
                >
                    {options.map((option) => (
                        <Button
                            key={option}
                            draggable 
                            onDragStart={() => handleDragStart(option)} 
                            onTouchStart={() => handleTouchStart(option)} 
                            sx={{ width: isSmallScreen ? '50px' : '100px' }} 
                        >
                            {option}
                        </Button>
                    ))}
                </Box>
            </FormPostToDB>
        </Stack>
    );
}
