
import { Stack, TextField } from '@mui/material'
import { useState, useEffect } from 'react'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import useInput from '../../../useInput'
import { ModalStyle } from '../../../ModalStyle'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'

const formId = 'a1-u4-p3-e3.3'
const exerciseNum = '3.3'
const exerciseTitle = '3.3. - Grammar exercise: Present simple tense'

export default function BasicModal({ exercise }) {
    const [open, setOpen] = useState(false)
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
    const questions = {
        1: ".you.(play). the piano?",
        2: ".She.(work). on weekends?.",
        3: ".They.(know). how to swim?.",
        4: ".It.(get). cold in the winter here?.",
        5: ".Your parents.(watch). TV in the evening?.",
    }

    const [answers, setAnswers] = useState({
        1: ['', ''],
        2: ['', ''],
        3: ['', ''],
        4: ['', ''],
        5: ['', ''],
    })


    const changeAnswers = (questionNumber, value, index) => {
        setAnswers((prevAnswers) => ({
            ...prevAnswers,
            [questionNumber]: prevAnswers[questionNumber].map((ans, i) =>
                i === index ? value : ans),
        }))
    }

    useEffect(() => {
        console.log(answers)
    }, [answers])

    return (
        <Stack
            direction='column'
        >
            <ParagraphModal>
                Exercise 3: Questions
                <br />
                Instructions: Formulate questions using "do" or "does" with the given verb.
            </ParagraphModal>

            <FormPostToDB
                formId={formId}
                objectAnswers={answers}
                exerciseNum={exerciseNum}
            >

                <Stack
                    sx={{
                        marginTop: '0.2rem',
                        gap: '1rem',
                    }}
                >
                    {Object.keys(questions).map((key) => (
                        <ParagraphModal key={key}>
                            <span style={ModalStyle.textBold}>{key}. </span>
                            {questions[key].split('.')[0]}

                            <TextField
                                id={`standard-basic-${key}`}
                                variant='standard'
                                size='small'
                                sx={{ margin: '0 .5rem' }}
                                onChange={(event) => changeAnswers(key, event.target.value,0)}
                            />

                            <span style={ModalStyle.textBold}>
                                {questions[key].split('.')[1]}
                            </span>
                            <TextField
                                id={`standard-basic2-${key}`}
                                variant='standard'
                                size='small'
                                sx={{ margin: '0 .5rem' }}
                                onChange={(event) => changeAnswers(key, event.target.value,1)}
                            />
                            <span style={ModalStyle.textBold}>
                                {questions[key].split('.')[2]}
                            </span>

                            {questions[key].split('.')[3]}

                        </ParagraphModal>
                    ))}
                </Stack>
            </FormPostToDB>
        </Stack>
    )
}
