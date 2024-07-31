import { Box } from '@mui/material'
import TitleIndex from '@/Components/bookComponents/a2/ui/IndexComponents/TitleIndex/TitleIndex'
import SubtitleIndex from '@/Components/bookComponents/a2/ui/IndexComponents/SubtitleIndex/SubtitleIndex'
import ObjectivesItem from '@/Components/bookComponents/a2/ui/IndexComponents/ListIndex/ObjectivesItem'
import TitleList from '@/Components/bookComponents/a2/ui/IndexComponents/ListIndex/TitleList'
import ListIndex from '@/Components/bookComponents/a2/ui/IndexComponents/ListIndex/ListIndex'

export default function A2Unit0Page3() {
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
			<Unit4 />
			<Unit5 />
			<Unit6 />
		</Box>
	)
}

const Unit6 = () => {
	const items = [
		{
			strong: 'Listening: ',
			text: 'Conversation about different transportation experiences.',
		},
		{ strong: 'Reading: ', text: 'Facts about unique transportation methods.' },
		{
			strong: 'Grammar: ',
			text: 'Can/can’t, could/couldn’t for abilities and permissions.',
		},
		{
			strong: 'Speaking: ',
			text: 'Describing a photo related to transportation problems.',
		},
		{ strong: 'Vocabulary: ', text: 'Transport - related terminology.' },
	]
	return (
		<>
			<SubtitleIndex>Unit 6: Travel and Transportation</SubtitleIndex>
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
					To talk about different modes of transportation, personal travel
					experiences, and to describe places and journeys.
				</ObjectivesItem>
				<TitleList>Activities: </TitleList>
				<ListIndex items={items} />
			</Box>
		</>
	)
}

const Unit5 = () => {
	const items = [
		{
			strong: 'Speaking: ',
			text: 'Preferences for shopping online vs. in-store.',
		},
		{
			strong: 'Listening: ',
			text: 'A shopping experience in a clothing store.',
		},
		{ strong: 'Reading: ', text: 'Advertisements and promotional offers.' },
		{ strong: 'Grammar: ', text: 'Modal verbs for permission and requests.' },
		{ strong: 'Writing: ', text: 'Writing a complaint letter.' },
	]
	return (
		<>
			<SubtitleIndex>Unit 5: Shopping and Services</SubtitleIndex>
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
					To discuss shopping habits, online shopping experiences, and to
					navigate customer service scenarios.
				</ObjectivesItem>
				<TitleList>Activities: </TitleList>
				<ListIndex items={items} />
			</Box>
		</>
	)
}

const Unit4 = () => {
	const items = [
		{ strong: 'Listening: ', text: 'Sharing awful vacation experiences.' },
		{
			strong: 'Speaking: ',
			text: 'Describing the worst and best vacation memories.',
		},
		{ strong: 'Vocabulary: ', text: 'Weather conditions.' },
		{ strong: 'Grammar', text: 'Past continuous tense.' },
	]
	return (
		<>
			<SubtitleIndex>Unit 4: It Was Awful</SubtitleIndex>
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
					To describe negative experiences, with a focus on vocabulary related
					to weather and travel mishaps, and grammar for expressing past events.
				</ObjectivesItem>
				<TitleList>Activities: </TitleList>
				<ListIndex items={items} />
			</Box>
		</>
	)
}
