import { Colors } from '@/utils/Colors'
import { IconButton, Typography } from '@mui/material'
import * as style from './soupStyle.module.css'

export default function SoupButton({ fx, letter, active }) {
	return (
		<IconButton
			onClick={fx}
			disableElevation
			className={style.button}
			sx={{

				width: {
					xs: '2rem',
					sm:'4rem',
				},
				height: {
					xs: '2rem',
					sm:'4rem',
				},
				fontSize: '1rem',
					fontWeight: 'bold',
					paddingY: '.5rem',
					color: Colors.bookA2Paragraph.main,
				backgroundColor: active ? Colors.bookA2Square.orange : 'transparent',
				borderRadius: '10px',
			}}
		>
			{letter}
			
		</IconButton>
	)
}
