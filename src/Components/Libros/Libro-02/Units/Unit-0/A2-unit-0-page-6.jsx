import { Box } from '@mui/material'
import TitleIndex from '@/Components/bookComponents/a2/ui/IndexComponents/TitleIndex/TitleIndex'
import SubtitleIndex from '@/Components/bookComponents/a2/ui/IndexComponents/SubtitleIndex/SubtitleIndex'
import ObjectivesItem from '@/Components/bookComponents/a2/ui/IndexComponents/ListIndex/ObjectivesItem'
import TitleList from '@/Components/bookComponents/a2/ui/IndexComponents/ListIndex/TitleList'
import ListIndex from '@/Components/bookComponents/a2/ui/IndexComponents/ListIndex/ListIndex'

export default function A2Unit0Page6() {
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
			<Unit10 />
			<Unit11 />
		</Box>
	)
}

const Unit11 = () => {
	const topics = [
		{ text: 'Discussing technological advancements and predictions.' },
		{ text: 'Grammar focus on Future Continuous and Future Perfect tenses.' },
		{ text: 'Vocabulary development related to technology.' },
		{ text: "Writing an opinion essay on smartphones' impact on teenagers." },
	]
	const skills = [
		{ text: 'Speaking and listening on topics of technological innovation.' },
		{
			text: 'Grammar proficiency in expressing future actions and predictions.',
		},
		{ text: 'Vocabulary expansion in the context of technology.' },
		{
			text: "Writing coherent and persuasive essays on technology's societal impact.",
		},
	]
	return (
		<>
			<SubtitleIndex>Unit 11: Technology and Innovations</SubtitleIndex>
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
					To discuss the impact and future of technology using future tenses.
				</ObjectivesItem>
				<TitleList>Key Topics: </TitleList>
				<ListIndex items={topics} />
				<TitleList>Skills Developed: </TitleList>
				<ListIndex items={skills} />
			</Box>
		</>
	)
}

const Unit10 = () => {
	const topics = [
		{
			text: 'Writing a book review incorporating comparative and superlative adjectives.',
		},
	]
	const skills = [
		{ text: 'Enhanced descriptive language for media and entertainment.' },
		{ text: 'Critical reading of reviews and identifying key elements.' },
		{ text: 'Writing persuasive and informative book reviews.' },
	]
	return (
		<>
			<Box
				component='ol'
				sx={{
					paddingRight: '35px',
					margin: '0px',
					listStyleType: 'disc',
				}}
			>
				<ListIndex items={topics} />
				<TitleList>Skills Developed: </TitleList>
				<ListIndex items={skills} />
			</Box>
		</>
	)
}
