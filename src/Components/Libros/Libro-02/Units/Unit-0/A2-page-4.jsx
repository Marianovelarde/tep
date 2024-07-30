import { Box } from '@mui/material'
import TitleIndex from '@/Components/bookComponents/a2/ui/IndexComponents/TitleIndex/TitleIndex'
import SubtitleIndex from '@/Components/bookComponents/a2/ui/IndexComponents/SubtitleIndex/SubtitleIndex'
import ObjectivesItem from '@/Components/bookComponents/a2/ui/IndexComponents/ListIndex/ObjectivesItem'
import TitleList from '@/Components/bookComponents/a2/ui/IndexComponents/ListIndex/TitleList'
import ListIndex from '@/Components/bookComponents/a2/ui/IndexComponents/ListIndex/ListIndex'

export default function A2Page4() {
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
			{/* cuidado mobile con examfocus */}
			<ExamFocus />
			<Unit7 />
			<Unit8 />
		</Box>
	)
}

const Unit8 = () => {
	const items = [{ text: 'Listening to descriptions of homes.' }]
	return (
		<>
			<SubtitleIndex>Unit 8: Homes and Habitats</SubtitleIndex>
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
					To describe homes and habitats using &quot;there is/there are&quot;
					and prepositions of place.
				</ObjectivesItem>
				<TitleList>Key Topics: </TitleList>
				<ListIndex items={items} />
			</Box>
		</>
	)
}

const Unit7 = () => {
	const topics = [
		{ text: 'Listening to conversations about health issues.' },
		{ text: 'Grammar focus on modal verbs: "should," "have to," "need to."' },
		{ text: 'Reading on health matters and identifying correct statements.' },
		{
			text: 'Exercises on filling in blanks and sentence completion with the correct modal verb forms.',
		},
	]
	const skills = [
		{ text: 'Listening comprehension in health contexts.' },
		{ text: 'Grammar accuracy with modal verbs.' },
		{ text: 'Reading for specific information in health -related texts.' },
		{ text: 'Speaking practice through health advice role-plays.' },
	]
	return (
		<>
			<SubtitleIndex>Unit 7: Health and Body</SubtitleIndex>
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
					To understand conversations about health problems and learn the
					correct usage of modal verbs related to health advice.
				</ObjectivesItem>
				<TitleList>Key Topics: </TitleList>
				<ListIndex items={topics} />
				<TitleList>Skills Developed: </TitleList>
				<ListIndex items={skills} />
			</Box>
		</>
	)
}

const ExamFocus = () => {
	const items = [
		{ text: 'Reading comprehension tests.' },
		{ text: 'Listening exercises based on real -life scenarios.' },
		{
			text: 'Speaking exercises focusing on personal experiences and opinions.',
		},
		{
			text: 'Writing tasks including emails, letters, and story writing based on prompts.',
		},
	]
	return (
		<>
			<Box
				component='p'
				sx={{
					fontSize: '12px',
					fontWeight: 'bold',
					paddingLeft: '30px',
				}}
			>
				Exam Focus
			</Box>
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
					To consolidate learning through exam -style listening, reading,
					speaking, and writing exercises across all units.
				</ObjectivesItem>
				<TitleList>Activities: </TitleList>
				<ListIndex items={items} />
			</Box>
		</>
	)
}
