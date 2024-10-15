/* eslint-disable react/no-unescaped-entities */
import Box from '@mui/material/Box';
import { Typography } from '@mui/material';
import { Stack } from '@mui/material';
import img from '@/assets/modalMedia/A1/unit-12/exercise1-unit-12.png';
import { useState } from 'react';
import ModalContainer from '@/Components/ModalExercises/ModalContainer';
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB';
import { useMediaQuery } from '@mui/material';
import useInput from '../../../useInput'

const formId = 'a1-u12-p2-e2';
const exerciseNum = 2;
const exerciseTitle = '2.- Listening';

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

export function Content() {
    const isSmallScreen = useMediaQuery((theme) => theme.breakpoints.down('sm'));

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

	const [answers, changeAnswers] = useInput({ answersList })

    const selectOptions = [
        ['is going to', 'is', 'is staying'], 
        ['are going to', 'is going to', 'are staying'],
        ['is going to meet', 'is meeting', 'is going to see'], 
        ['are going to', 'is going to', 'are staying'], 
        ['is going to', 'are going to', 'is'], 
        ['are going to', 'is going to', 'have'], 
        ['are going to', 'is going to', 'have'], 
        ['is going to', 'are going to', 'is'], 
        ['are going to', 'is going to', 'is'], 
        ['is going to', 'are going to', 'have'], 
    ];

    return (
        <>
            <Box
                sx={{
                    maxHeight: isSmallScreen ? '75vh' : 'auto',
                    overflowY: 'auto',
                }}
            >
                <Stack>
                    <Typography
                        sx={{
                            fontSize: '1rem',
                            fontWeight: 400,
                            marginTop: '1rem',
                        }}
                    >
                        Read the following text and choose the correct option for each gap,
                        focusing on the use of 'be going to' for future intentions.
                    </Typography>

                    <Box
                        component='img'
                        sx={{ width: '100%', height: 'auto', marginTop: '10px' }}
                        alt='Madrid Image'
                        src={img}
                    />
                    <Stack
                        sx={{
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            gap: '1rem',
                            padding: '0 1rem', 
                        }}
                    >
						
			<FormPostToDB
				formId={formId}
				objectAnswers={answers}
				exerciseNum={exerciseNum}
			>
                        <Typography
                            sx={{
                                fontSize: '1rem',
                                fontWeight: 400,
                                lineHeight: '2rem',
                                marginTop: '1rem',
                            }}
                        >
                            Yesterday, I met my friend Anna. She is excited because she is
                            making plans for the summer. Currently, she is taking Spanish
                            lessons because she <strong>(1)</strong>
                            <select
                                value={answers[1]}
								onChange={(event) => changeAnswers(1, event.target.value)}
                                style={{
                                    marginLeft: '0.5rem',
                                    border: '1px solid black',
                                    borderRadius: '4px',
                                }}
                            >
                                <option value=''>Select</option>
                                {selectOptions[0].map((option, index) => (
                                    <option key={index} value={option}>{option}</option>
                                ))}
                            </select>
                            to travel to Spain. When I asked her about her itinerary, she
                            mentioned she <strong>(2)</strong>
                            <select
                                value={answers[2]}
                                onChange={(event) => changeAnswers(2, event.target.value)}
                                style={{
                                    marginLeft: '0.5rem',
                                    border: '1px solid black',
                                    borderRadius: '4px',
                                }}
                            >
                                <option value=''>Select</option>
                                {selectOptions[1].map((option, index) => (
                                    <option key={index} value={option}>{option}</option>
                                ))}
                            </select>
                            visit Madrid first, as she <strong>(3)</strong>
                            <select
                                value={answers[3]}
                                onChange={(event) => changeAnswers(3, event.target.value)}
                                style={{
                                    marginLeft: '0.5rem',
                                    border: '1px solid black',
                                    borderRadius: '4px',
                                }}
                            >
                                <option value=''>Select</option>
                                {selectOptions[2].map((option, index) => (
                                    <option key={index} value={option}>{option}</option>
                                ))}
                            </select>
                            relatives there. She's unsure if she <strong>(4)</strong>
                            <select
                                value={answers[4]}
								onChange={(event) => changeAnswers(4, event.target.value)}
                                style={{
                                    marginLeft: '0.5rem',
                                    border: '1px solid black',
                                    borderRadius: '4px',
                                }}
                            >
                               {selectOptions[3].map((option, index) => (
                                    <option key={index} value={option}>{option}</option>
                                ))}
                            </select>
                            stay with them or at a hotel. I was curious about whether she
                            would travel alone, but she explained that she and her brother{' '}
                            <strong>(5)</strong>
                            <select
                                value={answers[5]}
								onChange={(event) => changeAnswers(5, event.target.value)}
                                style={{
                                    marginLeft: '0.5rem',
                                    border: '1px solid black',
                                    borderRadius: '4px',
                                }}
                            >
                                <option value=''>Select</option>
                                {selectOptions[4].map((option, index) => (
                                    <option key={index} value={option}>{option}</option>
                                ))}
                            </select>
                            go together. They <strong>(6)</strong>
                            <select
                                value={answers[6]}
                                onChange={(event) => changeAnswers(6, event.target.value)}
                                style={{
                                    marginLeft: '0.5rem',
                                    border: '1px solid black',
                                    borderRadius: '4px',
                                }}
                            >
                                <option value=''>Select</option>
                                {selectOptions[5].map((option, index) => (
                                    <option key={index} value={option}>{option}</option>
                                ))}
                            </select>
                            also thinking about visiting other cities like Barcelona and
                            Valencia. Anna confessed they <strong>(7)</strong>
                            <select
                                value={answers[7]}
                                onChange={(event) => changeAnswers(7, event.target.value)}
                                style={{
                                    marginLeft: '0.5rem',
                                    border: '1px solid black',
                                    borderRadius: '4px',
                                }}
                            >
                                <option value=''>Select</option>
                                {selectOptions[6].map((option, index) => (
                                    <option key={index} value={option}>{option}</option>
                                ))}
                            </select>
                            not decided on all the details yet. She <strong>(8)</strong>
                            <select
                                value={answers[8]}
								onChange={(event) => changeAnswers(8, event.target.value)}
                                style={{
                                    marginLeft: '0.5rem',
                                    border: '1px solid black',
                                    borderRadius: '4px',
                                }}
                            >
                               {selectOptions[7].map((option, index) => (
                                    <option key={index} value={option}>{option}</option>
                                ))}
                            </select>
                            to start packing soon and <strong>(9)</strong>
                            <select
                                value={answers[9]}
                                onChange={(event) => changeAnswers(9, event.target.value)}
                                style={{
                                    marginLeft: '0.5rem',
                                    border: '1px solid black',
                                    borderRadius: '4px',
                                }}
                            >
                                <option value=''>Select</option>
                                {selectOptions[8].map((option, index) => (
                                    <option key={index} value={option}>{option}</option>
                                ))}
                            </select>
                            buy a travel guide. Lastly, she hopes they <strong>(10)</strong>
                            <select
                                value={answers[10]}
								onChange={(event) => changeAnswers(10, event.target.value)}
                                style={{
                                    marginLeft: '0.5rem',
                                    border: '1px solid black',
                                    borderRadius: '4px',
                                }}
                            >
                                <option value=''>Select</option>
                                {selectOptions[9].map((option, index) => (
                                    <option key={index} value={option}>{option}</option>
                                ))}
                            </select>
                            have a great time together!
                        </Typography>
						</FormPostToDB>
                    </Stack>
					
                </Stack>
				
            </Box>
            
        </>
		
    );
}
