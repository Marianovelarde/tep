import { Box } from '@mui/material'
import TitleIndex from '@/Components/bookComponents/a2/ui/TitleIndex/TitleIndex'
import SubtitleIndex from '@/Components/bookComponents/a2/ui/SubtitleIndex/SubtitleIndex'

export default function A2Page2() {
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
			<SubtitleIndex>Unit 1: Forget About Monotony</SubtitleIndex>
			{/* En forma de ejemplo */}
		</Box>
	)
}
