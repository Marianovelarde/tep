import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import { Colors } from '@/utils/Colors'
import { Button, Divider } from '@mui/material'
import { toast } from 'react-hot-toast'
import styles from '@/Components/ModalExercises/ModalButtons/ModalExercisesButtons.module.css'

const buttonClose = (t) => (
	<Button
		size='small'
		sx={{
			width: '5rem',
			background: '#ccc',
			color: Colors.bookA2Paragraph.main,
			fontStyle: 'italic',
			marginLeft: '60%',
			fontSize: '12px',
			fontWeight: 'bold',
		}}
		className={styles.buttonClose}
		onClick={() => toast.dismiss(t.id)}
	>
		Close
	</Button>
)

const paragraphSize = '14px'

export const modalToastAllAnswers = (correctAns) => {
	toast(
		(t) => (
			<div style={{ display: 'flex', gap: '.1rem', flexDirection: 'column' }}>
				{correctAns?.data.map((elem, idx) => (
					<div key={idx}>
						<ParagraphModal
							
							margin='.5rem 1rem'
							fontSize={paragraphSize}
							bold={true}
						>
							{idx + 1} - {elem.answer}
						</ParagraphModal>
						<Divider />
					</div>
				))}
				{buttonClose(t)}
			</div>
		),
		{
			duration: 15000,
			style: {
				background: '#fdfdfd',
			},
		},
	)
}

export const modalToastNextAnswers = (correctAns, answerAcc) => {
	toast(
		(t) => (
			<div
				style={{
					width: '25rem',
					display: 'flex',
					flexDirection: 'column',
					gap: '.25rem',
				}}
			>
				<ParagraphModal bold={true} fontSize={paragraphSize}>
					{answerAcc + 1} - {correctAns?.data[answerAcc].answer}
				</ParagraphModal>
				{buttonClose(t)}
			</div>
		),
		{
			duration: 3000,
			style: {
				background: '#fdfdfd',
			},
		},
	)
}
