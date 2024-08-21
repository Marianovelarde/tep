import { Colors } from '@/utils/Colors'

export const ModalStyle = {
	boxContainer: {
		display: 'flex',
		flexDirection: 'column',
		gap: '2rem',
		paddingTop: '2rem',
		paddingBottom: {
			xs: 0,
			sm: '2rem',
		},
		width: '80%',
		margin: 'auto',
	},

	stackContainerScroll: {
		gap: '2rem',
		paddingTop: '2rem',
		paddingBottom: {
			xs: 0,
			sm: '4rem',
		},
		paddingX: '1rem',
		width: '80%',
		margin: 'auto',
		maxHeight: '60vh',
		overflowY: 'scroll',
		scrollbarWidth: 'thin',
	},

	stackColumn: { gap: '1rem', alignItems: 'center' },

	textBold: { fontWeight: 'bold' },

	checkboxImg: {
		width: '32px',
		height: '32px',
		border: `1px solid ${Colors.lightGray.main}`,
		borderRadius: '4px',
		marginRight: '1rem',
	},

	textButton: {
		backgroundColor: 'transparent',
		border: 'none',
	},
}
export default ModalStyle