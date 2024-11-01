
import { Stack, TextField } from '@mui/material'
import { useState } from 'react'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import useInput from '../../../useInput'
import { ModalStyle } from '../../../ModalStyle'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'

const formId = 'a1-u4-p3-e3.2'
const exerciseNum = '3.2'
const exerciseTitle = '3.2.- Grammar exercise: Present simple tense'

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
        1: "I.(not, eat). meat.",
        2: "She.(not, go). to the gym regularly.",
        3: "They.(not, speak). Spanish.",
        4: "It.(not, rain). much in the desert.",
        5: "John.(not, read). book very often.",
    }

    const answersList = {
        1: '',
        2: '',
        3: '',
        4: '',
        5: '',
    }

    const [answers, changeAnswers] = useInput({ answersList })

    return (
        <Stack
            direction='column'
        >
            <ParagraphModal>
                Exercise 2: Negative Sentences
                <br />
                Instructions: Use "Do not" or "Does not" to write the correct negative form of the verb
            </ParagraphModal>

            <FormPostToDB
                formId={formId}
                objectAnswers={answers}
                exerciseNum={exerciseNum}
            >

                <Stack
                    sx={{
                        marginTop: '1rem',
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
                                onChange={(event) => changeAnswers(key, event.target.value)}
                            />

                            <span style={ModalStyle.textBold}>
                                {questions[key].split('.')[1]}
                            </span>
                            {questions[key].split('.')[2]}
                        </ParagraphModal>
                    ))}
                </Stack>
            </FormPostToDB>
        </Stack>
    )
}
