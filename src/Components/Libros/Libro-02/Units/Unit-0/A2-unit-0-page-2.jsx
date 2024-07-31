import { Box } from '@mui/material'
import TitleIndex from '@/Components/bookComponents/a2/ui/IndexComponents/TitleIndex/TitleIndex'
import SubtitleIndex from '@/Components/bookComponents/a2/ui/IndexComponents/SubtitleIndex/SubtitleIndex'
import ObjectivesItem from '@/Components/bookComponents/a2/ui/IndexComponents/ListIndex/ObjectivesItem'
import TitleList from '@/Components/bookComponents/a2/ui/IndexComponents/ListIndex/TitleList'
import ListIndex from '@/Components/bookComponents/a2/ui/IndexComponents/ListIndex/ListIndex'

export default function A2Unit0Page2() {
	return (
		<Box
			sx={{
				width: '100%',
				display: 'flex',
				flexDirection: 'column',
				overflow: 'hidden',
			}}
		>
			<TitleIndex />
			<Unit1 />
			<Unit2 />
			<Unit3 />
		</Box>
	)
}

const Unit3 = () => {
	const items = [
		{ strong: 'Speaking: ', text: 'Sharing dining experiences.' },
		{ strong: 'Listening: ', text: 'A conversation in a restaurant setting.' },
		{ strong: 'Reading: ', text: 'Reviews of restaurants.' },
		{ strong: 'Grammar: ', text: 'Expressions of quantity.' },
		{ strong: 'Writing: ', text: 'Writing a simple recipe.' },
	]
	return (
		<>
			<SubtitleIndex>Unit 3: Food and Restaurant</SubtitleIndex>
			<Box
				component='ol'
				sx={{
					paddingTop: '10px',
					paddingRight: '35px',
					margin: '0px',
					listStyleType: 'disc',
				}}
			>
				<ObjectivesItem>
					To discuss preferences and experiences related to food and dining out,
					including reading menus and writing recipes.
				</ObjectivesItem>
				<TitleList>Activities:</TitleList>
				<ListIndex items={items} />
			</Box>
		</>
	)
}

const Unit2 = () => {
	const items = [
		{ strong: 'Grammar: ', text: 'Simple past tense.' },
		{
			strong: 'Vocabulary: ',
			text: 'Family relations and adjectives for personality.',
		},
		{ strong: 'Reading: ', text: "Text about Emily's Grandfather." },
		{
			strong: 'Listening: ',
			text: ' Conversations about family and personal history.',
		},
		{ strong: 'Speaking: ', text: 'Discussing family and friends.' },
	]

	return (
		<>
			<SubtitleIndex>Unit 2: Family and Friends</SubtitleIndex>
			<Box
				component='ol'
				sx={{
					paddingTop: '10px',
					paddingRight: '35px',
					margin: '0px',
					listStyleType: 'disc',
				}}
			>
				<ObjectivesItem>
					To explore family dynamics, friendship, and related vocabulary and
					grammar.
				</ObjectivesItem>
				<TitleList>Activities:</TitleList>
				<ListIndex items={items} />
			</Box>
		</>
	)
}

const Unit1 = () => {
	const items = [
		{ strong: 'Listening exercise: ', text: 'Understanding daily routines.' },
		{
			strong: 'Speaking: ',
			text: 'Discussing the impact of routines on mood and changes in routines.',
		},
		{ strong: 'Vocabulary: ', text: 'Everyday activities and routines.' },
		{ strong: 'Grammar: ', text: 'Present simple vs. present continuous.' },
	]
	return (
		<>
			<SubtitleIndex>Unit 1: Forget About Monotony</SubtitleIndex>
			<Box
				component='ol'
				sx={{
					paddingTop: '10px',
					paddingRight: '35px',
					margin: '0px',
					listStyleType: 'disc',
				}}
			>
				<ObjectivesItem>
					To enhance listening skills through daily routine descriptions and
					improve speaking, vocabulary, and grammar related to everyday
					activities.
				</ObjectivesItem>
				<TitleList>Activities: </TitleList>
				<ListIndex items={items} />
			</Box>
		</>
	)
}
