import { useState } from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Checkbox,
} from '@mui/material';


import { ModalStyle } from '../../../ModalStyle'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import { Stack, Typography } from '@mui/material'
import AudioPlayer from "@/Components/bookComponents/globals/AudioPlayer";

import audioModal from '@/assets/modalMedia/A1/unit-4/audios/A1_Unit_4_Modal_5.mp3'
import FormPostToDB from "@/Components/bookComponents/globals/ModalHandler/FormPostToDB";
import ParagraphModal from "@/Components/bookComponents/globals/ParagraphModal";

const formId = 'a1-u4-p4-e5'
const exerciseNum = 5
const exerciseTitle = '5.- Listening activity: Daily Routines'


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
    const activities = [
        "Morning jog",
        "Work from home",
        "Go swimming",
        "Grocery shopping",
        "Evening class",
        "Coffee with friends",
        "Family dinner",
        "Read before bed"
    ];

    const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

    const [answer, setAnswer] = useState({});

    const handleCheck = (activity, day) => {
        const key = `${activity}-${day}`;
        setAnswer(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <Stack>
            <ParagraphModal>
                Listening exercise Checklist
            </ParagraphModal>

            <FormPostToDB
                formId={formId}
                objectAnswers={answer}
                exerciseNum={exerciseNum}
            >
                <Stack
                    direction='column'
                    sx={{
                        width: '80%',
                        alignItems: 'center',
                        alignSelf: 'center',
                        gap: '2rem',
                        marginBottom: '2rem',
                        padding: '2rem',
                    }}
                >
                    <AudioPlayer archive={audioModal} />
                    </Stack>
                    <TableContainer component={Paper} sx={{ maxWidth: '100%', overflowX: 'auto', backgroundColor: '#d9e8ff', borderColor: '#164773' }}>
                        <Table aria-label="activity">
                            <TableHead>
                                <TableRow>
                                    <TableCell sx={{ fontWeight: 'bold', borderColor: '#164773' }}>Activity</TableCell>
                                    {days.map(day => (
                                        <TableCell key={day} align="center" sx={{ fontWeight: 'bold', borderColor: '#164773' }}>
                                            {day}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {activities.map((activity, index) => (
                                    <TableRow key={activity} sx={{ '&:nth-of-type(odd)': { backgroundColor: '#d9e8ff', borderColor: '#164773' } }}>
                                        <TableCell component="th" scope="row" sx={{ borderColor: '#164773' }}>
                                            {activity}
                                        </TableCell>
                                        {days.map(day => (
                                            <TableCell key={`${activity}-${day}`} align="center" sx={{ borderColor: '#164773' }}>
                                                <Checkbox
                                                    checked={answer[`${activity}-${day}`] || false}
                                                    onChange={() => handleCheck(activity, day)}
                                                    inputProps={{ 'aria-label': `${activity} on ${day}` }}
                                                />
                                            </TableCell>
                                        ))}
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
            </FormPostToDB>
        </Stack>
    );
}