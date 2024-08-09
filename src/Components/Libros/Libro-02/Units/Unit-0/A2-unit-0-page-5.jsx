import { Box } from '@mui/material'
import TitleIndex from '@/Components/bookComponents/a2/ui/IndexComponents/TitleIndex/TitleIndex'
import SubtitleIndex from '@/Components/bookComponents/a2/ui/IndexComponents/SubtitleIndex/SubtitleIndex'
import ObjectivesItem from '@/Components/bookComponents/a2/ui/IndexComponents/ListIndex/ObjectivesItem'
import TitleList from '@/Components/bookComponents/a2/ui/IndexComponents/ListIndex/TitleList'
import ListIndex from '@/Components/bookComponents/a2/ui/IndexComponents/ListIndex/ListIndex'

export default function A2Unit0Page5() {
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
			<Unit8 />
			<Unit9 />
			<Unit10 />
		</Box>
	)
}

const Unit10 = () => {
	const topics = [
		{ text: 'Describing entertainment experiences.' },
		{ text: 'Grammar focus on comparative and superlative adjectives.' },
		{ text: 'Reading and understanding book reviews.' },
	]
	return (
		<>
			<SubtitleIndex>Unit 10: Media and Entertainment</SubtitleIndex>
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
					To discuss media and entertainment, emphasizing comparative and
					superlative adjectives.
				</ObjectivesItem>
				<TitleList>Key Topics: </TitleList>
				<ListIndex items={topics} />
			</Box>
		</>
	)
}

const Unit9 = () => {
	const topics = [
		{ text: 'Reflecting on education and work experiences.' },
		{ text: 'Grammar focus on Present Perfect Simple tense.' },
		{ text: 'Future tenses for predicting career and education paths.' },
		{ text: 'Listening to discussions about job roles and responsibilities.' },
	]
	const skills = [
		{ text: 'Reflective listening and speaking on personal experiences.' },
		{
			text: 'Mastery of Present Perfect tense for past experiences with present relevance.',
		},
		{ text: 'Future planning using appropriate future tenses.' },
	]
	return (
		<>
			<SubtitleIndex>Unit 9: Education and Work</SubtitleIndex>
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
					To explore experiences in education and work, focusing on the Present
					Perfect tense.
				</ObjectivesItem>
				<TitleList>Key Topics: </TitleList>
				<ListIndex items={topics} />
				<TitleList>Skills Developed: </TitleList>
				<ListIndex items={skills} />
			</Box>
		</>
	)
}

const Unit8 = () => {
	const items = [
		{
			text: 'Grammar focus on "there is / there are" and prepositions of place.',
		},
		{
			text: 'Activities for practicing sentence structure and spatial descriptions.',
		},
		{
			text: 'Speaking activity using picture descriptions to practice prepositions.',
		},
	]
	const skills = [
		{ text: 'Enhanced listening skills for descriptions of spaces.' },
		{ text: 'Accuracy in grammar for describing locations and quantities.' },
		{
			text: "Ability to describe spaces and objects' locations verbally and in writing.",
		},
	]
	return (
		<Box
			component='ol'
			sx={{
				paddingRight: '35px',
				margin: '0px',
				listStyleType: 'disc',
			}}
		>
			<ListIndex items={items} />
			<TitleList>Skills Developed: </TitleList>
			<ListIndex items={skills} />
		</Box>
	)
}
