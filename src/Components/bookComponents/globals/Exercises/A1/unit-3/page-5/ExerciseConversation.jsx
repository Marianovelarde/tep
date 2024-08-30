import { Paper, Stack, TextField } from '@mui/material'
import ModalStyle from '../../../ModalStyle'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'

export default function ExerciseConversation({ nro, q, fx }) {
	return (
		<Paper
			sx={{
				width: {
					xs: '90%',
					sm: '40%',
				},
				padding: '2.5%',
			}}
		>
			<ParagraphModal bold={true}> Coversation {nro}:</ParagraphModal>
			<ParagraphModal>Questions:</ParagraphModal>
			<Stack>
				{Object.keys(q).map((key) => (
					<>
						<ParagraphModal key={key}>
							<span style={ModalStyle.textBold}>{key}. </span>
							{q[key]}
						</ParagraphModal>
						<TextField
							id={`standard-basic-${key}`}
							variant='standard'
							size='small'
							sx={{ width: '90%', margin: 'auto auto 2rem' }}
							onChange={(event) => fx(key, event.target.value)}
						/>
					</>
				))}
			</Stack>
		</Paper>
	)
}
