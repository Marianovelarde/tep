
import React from 'react'
import { Container, Stack, Box, Typography, List, ListItem, ListItemText } from '@mui/material'
import { PageBookContainer } from '../../../bookComponents/globals/PageBookContainer'
import { IndexTitle } from '../../../bookComponents/globals/IndexTitle'
import { TitleIndexGradient } from '../../../bookComponents/a1/ui/titles/TitleIndexGradient'
import { ListIndexText } from '../../../bookComponents/globals/ListIndexText'

export default function Page1() {

    return (
        <PageBookContainer ml="2rem">
            <Box sx={{ marginBottom: "1rem" }}>
                <TitleIndexGradient>
                    Contenido
                </TitleIndexGradient>
            </Box>


            <Box sx={{padding:0, margin:0, width:"34rem"}}>
                <IndexTitle width="20rem">
                    Unit 1: Hello world!
                </IndexTitle>
                <List sx={{padding:0, margin:0, width:"34rem"}}>
                    <ListIndexText boldText={"Grammar:"}>Verb to be in the present tense, greetings, subject pronouns </ListIndexText>
                    <ListIndexText boldText={"Vocabulary:"}>Matching greetings with times of day; nationalities and countries</ListIndexText>
                </List>

            </Box>
            <List>
                <ListItem >
                    <ListItemText>

                    </ListItemText>
                </ListItem>
            </List>
        </PageBookContainer >
    )
}