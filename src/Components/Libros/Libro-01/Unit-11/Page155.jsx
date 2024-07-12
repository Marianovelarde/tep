import { Box, Stack, Typography } from "@mui/material";
import ModalExercises from "../../../../Libro01/Unit-01/ModalExercises";
import imagen1 from "../../../../assets/imgBookPages/page155_1.png";
import imagen2 from "../../../../assets/imgBookPages/page155_2.png";

export default function Page125() {
    return (
        <Stack className="pageForm">
            <Box className="bookContainer">
                <h3
                    className="blueTitleWBG"
                    style={{ display: "inline-block", padding: "10px 30px", width: "293px" }}
                >
                    4.- Reading:
                </h3>
                <Box
                    sx={{ marginBottom: "29px" }}
                >
                    <p style={{ marginBottom: "10px" }}>
                        Short Biographies or Personal Stories with Multiple Choice Questions
                    </p>

                    <p>
                        In this section, you will read three short texts. Each one is
                        either a biography of a person or a  personal story.
                        After reading each text, you will answer two multiple-choice
                        questions based on  the content of the reading.
                    </p>
                </Box>

                <Box
                    sx={{ display: "grid", gridTemplateColumns: "3fr 4fr", gap: "20px" }}
                >

                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: "column",
                        }}
                    >
                        <img
                            src={imagen1}
                            alt=""
                            style={{ width: "255px", heigth: "122px", objectFit: "cover", marginBottom: "12px" }}
                        />

                        <Box style={{ marginBottom: "30px" }}>
                            <p className="bold" style={{ marginBottom: "3px" }}>
                                Maria's Journey:

                            </p>
                            <p>
                                Maria was born in Spain in 1985.
                                She grew up in a small village near Barcelona.
                                When she was  18, she moved to the city to study
                                at the University of Barcelona. Maria graduated
                                in 2007 and  started working as a teacher. In 2012,
                                she traveled to Thailand, which was a life-changing
                                experience. She learned a lot about different cultures
                                and met many new friends.

                            </p>
                        </Box>
                        <img
                            src={imagen2}
                            alt=""
                            style={{ width: "255px", heigth: "122px", objectFit: "cover", marginBottom: "12px" }}
                        />

                        <Box>
                            <p className="bold" style={{ marginBottom: "3px" }}>Alex's Achievement:: </p>
                            <p>
                                Alex, born in Canada in 1990, has always loved music.
                                He started playing the guitar when he  was ten. By the
                                time he was 15, he had formed a band with his friends.
                                They performed in local  events and won a music competition
                                in 2008. Alex's biggest dream was to record his own  album,
                                which he achieved in 2015.
                                F
                            </p>
                        </Box>

                    </Box>

                    <Box>

                        <Box>
                            <Box sx={{ display: "flex", gap: "10px" }}>
                                <ModalExercises />
                                <p className="bold">
                                    Where did Maria move when she was 18?                                </p>
                            </Box>
                            <Box sx={{ marginLeft: "38px", marginTop: "30px" }}>
                                <p>
                                    - A) Thailand
                                </p>
                                <p>
                                    - B) Barcelona
                                </p>
                                <p>
                                    - C) A small village
                                </p>
                            </Box>
                        </Box>

                        <Box>
                            <Box sx={{ display: "flex", gap: "10px", marginTop: "40px" }}>

                                <p className="bold" style={{ marginLeft: "38px", marginTop: "26px" }}>What did Maria do in 2012?</p>
                            </Box>
                            <Box sx={{ marginLeft: "38px", marginTop: "30px" }}>
                                <p>
                                    - A) Started working as a teacher
                                </p>
                                <p>
                                    - B) Graduated from the University
                                </p>
                                <p>
                                    - C) Traveled to Thailand
                                </p>
                            </Box>
                        </Box>

                        <Box>
                            <Box sx={{ display: "flex", gap: "10px", marginTop: "73px" }}>
                                <ModalExercises />
                                <p className="bold">What did Alex's band win in 2008?</p>
                            </Box>
                            <Box sx={{ marginLeft: "38px", marginTop: "30px" }}>
                                <p>
                                    - A) A trip to Thailand
                                </p>
                                <p>
                                    - B) A music competition
                                </p>
                                <p>
                                    - C) A chance to record an album
                                </p>
                            </Box>
                        </Box>

                        <Box>
                            <Box sx={{ display: "flex", gap: "10px", marginTop: "40px" }}>

                                <p className="bold" style={{ marginLeft: "38px", marginTop: "25.9px" }}>When did Alex achieve his dream?</p>
                            </Box>
                            <Box sx={{ marginLeft: "38px", marginTop: "30px" }}>
                                <p>
                                    - A) In 2008
                                </p>
                                <p>
                                    - B) In 2015
                                </p>
                                <p>
                                    - C) When he was 15
                                </p>
                            </Box>
                        </Box>
                    </Box>
                </Box>

            </Box>

            <Box className="pageFooter">
                <p className="numberPage">112</p>
            </Box>
        </Stack>
    );
}
