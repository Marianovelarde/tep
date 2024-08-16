/* 
        # Modo de uso
               
        <EmailFormA2 titleWindow='New Email' from='my' to='you' subject='Hi!'>
        ... texto del cuerpo del email ...
        </EmailFormA2>
 */

import { Colors } from '@/utils/Colors'
import { Box, Stack } from '@mui/material'
import buttons from './buttons.svg'
import ParagraphA2 from '../ParagraphA2/ParagraphA2'

export default function EmailFormA2({
	titleWindow,
	from,
	to,
	subject,
	children,
	width = '33.3rem',
}) {
	const stackStyle = {
		display: 'flex',
		flexDirection: 'row',
		flexWrap: 'nowrap',
		justifyContent: 'space-between',
		alignItems: 'center',
		padding: '.1rem 4.5%',
	}

	const boxInput = {
		width: '80%',
		height: '1.75rem',
		backgroundColor: Colors.bookA2Email.emailBody,
		borderRadius: 4,
		display: 'flex',
		alignItems: 'center',
		marginRight: '0.5rem',
	}

	const radius = 8
	const border = `solid 1px ${Colors.bookA2Email.windowBorder}`

	return (
		<Box sx={{ width: width }}>
			
            {/* Window decoration */}
            <Stack
				sx={{
					...stackStyle,
					backgroundColor: Colors.bookA2Email.windowFill,
					border: border,
					borderBottom: 0,
					borderTopLeftRadius: radius,
					borderTopRightRadius: radius,
				}}
			>
				<ParagraphA2 bold={true}> {titleWindow} </ParagraphA2>
				<img src={buttons} alt='buttons' width={98} height={12} />
			</Stack>

            {/* Email Header */}
			<Box
				sx={{
					backgroundColor: Colors.bookA2Email.emailHeader,
					paddingY: '.75rem',
					border: border,
					borderWidth: '0 1px',
				}}
			>
				<Stack sx={{ ...stackStyle }}>
					<ParagraphA2 bold={true}>From:</ParagraphA2>
					<Box sx={{ ...boxInput }}>
						<ParagraphA2 margin='0 1rem'>{from}</ParagraphA2>
					</Box>
				</Stack>

				<Stack sx={{ ...stackStyle }}>
					<ParagraphA2 bold={true}>To:</ParagraphA2>
					<Box sx={{ ...boxInput }}>
						<ParagraphA2 margin='0 1rem'>{to}</ParagraphA2>
					</Box>
				</Stack>

				<Stack sx={{ ...stackStyle }}>
					<ParagraphA2 bold={true}>Subject:</ParagraphA2>
					<Box sx={{ ...boxInput }}>
						<ParagraphA2 margin='0 1rem'>{subject}</ParagraphA2>
					</Box>
				</Stack>

			</Box>
            
            {/* email body */}
			<Box
				sx={{
					backgroundColor: Colors.bookA2Email.emailBody,
					padding: '2% 4.5%',
					border: border,
					borderTop: 0,
					borderBottomLeftRadius: radius,
					borderBottomRightRadius: radius,
				}}
			>
				{children}
			</Box>
		</Box>
	)
}
