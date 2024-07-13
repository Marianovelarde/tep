import { Box, List, ListItem, ListItemText, Stack, Typography } from '@mui/material'
import imagen3 from '../../../../assets/imgBookPages/page54_3.png'

const Page54 = () => {
    return (
        <Stack sx={{ width: '630px', height: '842px', border: 1, position: 'relative' }}>
            <Box style={{ marginLeft: "36px" }}>
                <h3 className="blueTitleWBG" style={{ display: "inline-block", marginTop: "43px", padding: "8px 30px", width: "230px" }}>
                    2.- Grammar Focus
                </h3>
                <p className='bold' style={{ fontSize: "12px" }}>
                    Object Pronouns
                </p>
            </Box>
            <Box sx={{ width: '100%', height: '100%', paddingTop: '15px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

                <List sx={{ width: '585px', height: '320px', padding: 0, border: '1px solid #828282', borderRadius:"8px" }}>

                    <ListItem sx={{ width: '100%', height: '40px', padding: 0, borderBottom: '1px solid #828282', bgcolor: '#164773' }}>
                        <ListItemText sx={{ width: '108px', height: '100%', padding: '0px 0px 0px 7px', bgcolor: '#164773', borderRight: '1px solid #8988AA', display: 'flex', alignItems: 'center', color: "#FFFFFF" }}>
                            <Typography sx={{ fontSize: '12px', fontWeight: 700, lineHeight: '18px', fontFamily: 'Inter' }}>
                                Object pronoun
                            </Typography>
                        </ListItemText>

                        <ListItemText sx={{ width: '280px', height: '100%', padding: '0px 0px 0px 7px', borderRight: '1px solid #8988AA', display: 'flex', alignItems: 'center', color: "#FFFFFF" }}>
                            <Typography sx={{ fontSize: '12px', fontWeight: 700, lineHeight: '18px', fontFamily: 'Inter' }}>
                                Use
                            </Typography>
                        </ListItemText>

                        <ListItemText sx={{ width: '197px', height: '100%', padding: '0px 0px 0px 7px', display: 'flex', alignItems: 'center', bgcolor: '#164773', color: "#FFFFFF" }}>
                            <Typography sx={{ fontSize: '12px', fontWeight: 700, lineHeight: '18px', fontFamily: 'Inter' }}>
                                Example Sentence
                            </Typography></ListItemText>

                    </ListItem>

                    <ListItem sx={{ width: '100%', height: '40px', padding: 0, borderBottom: '1px solid #828282' }}>

                        <ListItemText sx={{ width: '108px', height: '100%', padding: '0px 0px 0px 7px', borderRight: '1px solid #8988AA', display: 'flex', alignItems: 'center' }}>
                            <Typography sx={{ fontSize: '12px', fontWeight: 700, lineHeight: '18px', fontFamily: 'Inter' }}>
                                me
                            </Typography>
                        </ListItemText>

                        <ListItemText sx={{ width: '280px', height: '100%', padding: '0px 0px 0px 7px', borderRight: '1px solid #8988AA', display: 'flex', alignItems: 'center' }}>
                            <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '18px', fontFamily: 'Inter' }}>
                                Used as the object when the listener is the object of the action.
                            </Typography>
                        </ListItemText>

                        <ListItemText sx={{ width: '197px', height: '100%', padding: '0px 0px 0px 7px', display: 'flex', alignItems: 'center' }}>
                            <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '18px', fontFamily: 'Inter' }}>
                                My friend called <span className='bold'>me</span> yesterday.
                            </Typography>
                        </ListItemText>

                    </ListItem>

                    <ListItem sx={{ width: '100%', height: '40px', padding: 0, borderBottom: '1px solid #828282' }}>

                        <ListItemText sx={{ width: '108px', height: '100%', padding: '0px 0px 0px 7px', borderRight: '1px solid #8988AA', display: 'flex', alignItems: 'center' }}>
                            <Typography sx={{ fontSize: '12px', fontWeight: 700, lineHeight: '18px', fontFamily: 'Inter' }}>
                                you
                            </Typography>
                        </ListItemText>

                        <ListItemText sx={{ width: '280px', height: '100%', padding: '0px 0px 0px 7px', borderRight: '1px solid #8988AA', display: 'flex', alignItems: 'center' }}>
                            <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '18px', fontFamily: 'Inter' }}>
                                Used as the object when the listener is the object of the action.
                            </Typography>
                        </ListItemText>

                        <ListItemText sx={{ width: '197px', height: '100%', padding: '0px 0px 0px 7px', display: 'flex', alignItems: 'center' }}>
                            <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '18px', fontFamily: 'Inter' }}>
                                I can see you. <span className='bold'>you.</span>
                            </Typography>
                        </ListItemText>

                    </ListItem>


                    <ListItem sx={{ width: '100%', height: '40px', padding: 0, borderBottom: '1px solid #828282' }}>

                        <ListItemText sx={{ width: '108px', height: '100%', padding: '0px 0px 0px 7px', borderRight: '1px solid #8988AA', display: 'flex', alignItems: 'center' }}>
                            <Typography sx={{ fontSize: '12px', fontWeight: 700, lineHeight: '18px', fontFamily: 'Inter' }}>
                                him
                            </Typography>
                        </ListItemText>

                        <ListItemText sx={{ width: '280px', height: '100%', padding: '0px 0px 0px 7px', borderRight: '1px solid #8988AA', display: 'flex', alignItems: 'center' }}>
                            <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '18px', fontFamily: 'Inter' }}>
                                Used as the object referring to a male person or animal.
                            </Typography>
                        </ListItemText>

                        <ListItemText sx={{ width: '197px', height: '100%', padding: '0px 0px 0px 7px', display: 'flex', alignItems: 'center' }}>
                            <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '18px', fontFamily: 'Inter' }}>
                                She gave   <span className='bold'>him</span> a book.
                            </Typography>
                        </ListItemText>

                    </ListItem>


                    <ListItem sx={{ width: '100%', height: '40px', padding: 0, borderBottom: '1px solid #828282' }}>

                        <ListItemText sx={{ width: '108px', height: '100%', padding: '0px 0px 0px 7px', borderRight: '1px solid #8988AA', display: 'flex', alignItems: 'center' }}>
                            <Typography sx={{ fontSize: '12px', fontWeight: 700, lineHeight: '18px', fontFamily: 'Inter' }}>
                                her
                            </Typography>
                        </ListItemText>

                        <ListItemText sx={{ width: '280px', height: '100%', padding: '0px 0px 0px 7px', borderRight: '1px solid #8988AA', display: 'flex', alignItems: 'center' }}>
                            <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '18px', fontFamily: 'Inter' }}>
                                Used as the object referring to a female person or animal.
                            </Typography>
                        </ListItemText>

                        <ListItemText sx={{ width: '197px', height: '100%', padding: '0px 0px 0px 7px', display: 'flex', alignItems: 'center' }}>
                            <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '18px', fontFamily: 'Inter' }}>
                                He sent <span className='bold'>her</span> an email.
                            </Typography>
                        </ListItemText>

                    </ListItem>


                    <ListItem sx={{ width: '100%', height: '40px', padding: 0, borderBottom: '1px solid #828282' }}>

                        <ListItemText sx={{ width: '108px', height: '100%', padding: '0px 0px 0px 7px', borderRight: '1px solid #8988AA', display: 'flex', alignItems: 'center' }}>
                            <Typography sx={{ fontSize: '12px', fontWeight: 700, lineHeight: '18px', fontFamily: 'Inter' }}>
                                it
                            </Typography>
                        </ListItemText>

                        <ListItemText sx={{ width: '280px', height: '100%', padding: '0px 0px 0px 7px', borderRight: '1px solid #8988AA', display: 'flex', alignItems: 'center' }}>
                            <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '18px', fontFamily: 'Inter' }}>
                                Used as the object referring to a thing or an  animal.
                            </Typography>
                        </ListItemText>

                        <ListItemText sx={{ width: '197px', height: '100%', padding: '0px 0px 0px 7px', display: 'flex', alignItems: 'center' }}>
                            <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '18px', fontFamily: 'Inter' }}>
                                Can you move  <span className='bold'>it?</span>
                            </Typography>
                        </ListItemText>

                    </ListItem>

                    <ListItem sx={{ width: '100%', height: '40px', padding: 0, borderBottom: '1px solid #828282' }}>

                        <ListItemText sx={{ width: '108px', height: '100%', padding: '0px 0px 0px 7px', borderRight: '1px solid #8988AA', display: 'flex', alignItems: 'center' }}>
                            <Typography sx={{ fontSize: '12px', fontWeight: 700, lineHeight: '18px', fontFamily: 'Inter' }}>
                                us
                            </Typography>
                        </ListItemText>

                        <ListItemText sx={{ width: '280px', height: '100%', padding: '0px 0px 0px 7px', borderRight: '1px solid #8988AA', display: 'flex', alignItems: 'center' }}>
                            <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '18px', fontFamily: 'Inter' }}>
                                Used as the object when the speaker and others are the object of the action.
                            </Typography>
                        </ListItemText>

                        <ListItemText sx={{ width: '197px', height: '100%', padding: '0px 0px 0px 7px', display: 'flex', alignItems: 'center' }}>
                            <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '18px', fontFamily: 'Inter' }}>
                                They invited <span className='bold'>us</span> to the party.
                            </Typography>
                        </ListItemText>

                    </ListItem>


                    <ListItem sx={{ width: '100%', height: '40px', padding: 0, borderBottom: '1px solid #828282' }}>

                        <ListItemText sx={{ width: '108px', height: '100%', padding: '0px 0px 0px 7px', borderRight: '1px solid #8988AA', display: 'flex', alignItems: 'center' }}>
                            <Typography sx={{ fontSize: '12px', fontWeight: 700, lineHeight: '18px', fontFamily: 'Inter' }}>
                                them
                            </Typography>
                        </ListItemText>

                        <ListItemText sx={{ width: '280px', height: '100%', padding: '0px 0px 0px 7px', borderRight: '1px solid #8988AA', display: 'flex', alignItems: 'center' }}>
                            <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '18px', fontFamily: 'Inter' }}>
                                Used as the object referring to a group of people or  things.
                            </Typography>
                        </ListItemText>

                        <ListItemText sx={{ width: '197px', height: '100%', padding: '0px 0px 0px 7px', display: 'flex', alignItems: 'center' }}>
                            <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '18px', fontFamily: 'Inter' }}>
                                We can't hear <span className='bold'>them.</span>
                            </Typography>
                        </ListItemText>

                    </ListItem>

                </List>




            </Box>
            <Box style={{ marginLeft: "36px", marginBottom:"-12px" }}>
                <h3 className="blueTitleWBG" style={{ display: "inline-block", marginTop: "27px", padding: "12px 10px 8px 30px", width: "230px", fontWeight: 800 }}>
                    Total Tip!
                </h3>
                <img style={{ width: '60px', height: '60px', position: "absolute", left: "170px", bottom: "315px" }} src={imagen3} alt="" />
            </Box>

            <Box sx={{ width: '100%', height: '100%', marginTop: '14px', marginLeft: "36px", }}>

                <Box sx={{ width: '542px', height: '267px', borderRadius: '20px', bgcolor: '#D9E8FF', position: 'relative', zIndex: 1, }}>

                    <Box sx={{ width: '11%', height: '100%', paddingLeft: '20px' }}>

                        <Box sx={{ width: '542px', height: '267px', display: 'flex', flexDirection: 'column'}}>

                            <Typography sx={{ fontSize: '12px', fontWeight: 700, marginBottom:"9px", marginTop: "8px" }} >
                                To use object pronouns correctly in English (me, you, him, her, it, us, you, them), follow this concise tip:
                            </Typography>

                            <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px', height: "90px", width: "505px"}}>
                                <span className='bold'>1.</span> Identify the Object: Object pronouns are used to replace the object of a sentence, which is the entity receiving the action. First, identify the verb and then determine who or what is receiving the action of that verb. For example, in the sentence "I saw John at the store," John is receiving the action of seeing, so he can be replaced with "him" to say "I saw him at the store."
                            </Typography>

                            <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px', height: "35px", width: "505px"  }}><span className='bold'>2.</span> Position in the Sentence: Place the object pronoun after the verb or the preposition. For instance, "She gave me a gift" or "He was talking to them."
                            </Typography>

                            <Typography sx={{ fontSize: '12px', fontWeight: 400, lineHeight: '14.63px', height: "55px", width: "505px", marginTop:'14px'}}><span className='bold'>3.</span> Direct and Indirect Objects: Object pronouns can be used as both direct (receives the action directly) and indirect objects (receives the action indirectly). For example, "She told me (indirect object) a secret (direct object)."
                            </Typography>

                        </Box>
                    </Box>

                </Box>
                <Box sx={{ width: '548px', height: '274px', borderRadius: '20px', bgcolor: '#4F8AE3', position: 'absolute', left: '40px', bottom: '26px', zIndex: 0 }}></Box>
            </Box>

            <Box sx={{ width: '100%', textAlign: 'center', position: 'absolute', bottom: '9px', height: '15px' }}>
                <Typography sx={{ fontSize: '12px', fontWeight: 600 }}>110</Typography>
            </Box>
        </Stack>
    )
}

export default Page54