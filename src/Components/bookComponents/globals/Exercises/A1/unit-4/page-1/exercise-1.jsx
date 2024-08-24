import Modal from '@mui/material/Modal'
import QuizIcon from '@mui/icons-material/Quiz'
import {
	MenuItem,
	ListItemIcon,
	ListItemText,
	Stack,
} from '@mui/material'

import ModalExercises from '@/Components/ModalExercises/ModalExercises'
import { useEffect, useState } from 'react'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import { ModalStyle } from '../../../ModalStyle'
import SoupButton from './SoupButton'
import SoupDisable from './SopuDisable'

export default function BasicModal({ exercise }) {
	const [open, setOpen] = useState(false)
	const handleClose = () => setOpen(false)
	const handleClick = () => setOpen(true)
	return (
		<>
			<MenuItem onClick={handleClick}>
				<ListItemIcon>
					<QuizIcon fontSize='small' />
				</ListItemIcon>
				<ListItemText>{exercise.title}</ListItemText>
			</MenuItem>
			<Modal
				open={open}
				onClose={handleClose}
				aria-labelledby='modal-modal-title'
				aria-describedby='modal-modal-description'
			>
				<ModalExercises
					close={handleClose}
					Content={Content}
					exerciseTitle={'1.- Vocabul ary: Action verbs'}
				/>
			</Modal>
		</>
	)
}

export function Content() {
	const [answers, setAnswers] = useState({
		run: false,
		jump: false,
		play: false,
		read: false,
		write: false,
		climb: false,
		sing: false,
		dance: false,
		draw: false,
		cook: false,
	})

	const answerChange = (key) => {
		setAnswers({ ...answers, [key]: !answers[key] })
		if (answers[key]) {
			console.log('true')
		}
	}


	// const [answers, changeAnswer] = useCheckbox({ answersList })

	/* // control
	useEffect(() => {
		console.log(answers)
	}, [answers]) */

	return (
		<Stack sx={ModalStyle.stackContainerScroll}>
			<ParagraphModal>
				Look at the following picture. What do you see in the fridge? Check the
				correct answers:
			</ParagraphModal>

			{/* fila 1 */}
<SoupButton letter='P' fx={()=> set} />
<SoupButton letter='L' fx={} />
<SoupButton letter='A' fx={} />
<SoupButton letter='Y' fx={} />
<SoupDisable letter='E' />
<SoupDisable letter='D' />
<SoupDisable letter='X' />
<SoupDisable letter='U' />
<SoupDisable letter='Y' />
<SoupDisable letter='E' />

{/* FILA 2 */}
<SoupButton letter='D' fx={} />
<SoupDisable letter='W' />
<SoupButton letter='W' fx={} />
<SoupButton letter='R' fx={} />
<SoupButton letter='I' fx={} />
<SoupButton letter='T' fx={} />
<SoupButton letter='E' fx={} />
<SoupDisable letter='Q' />
<SoupDisable letter='T' />
<SoupDisable letter='I' />

{/* FILA 3 */}
<SoupButton letter='R' fx={} />
<SoupDisable letter='L' />
<SoupDisable letter='J' />
<SoupDisable letter='B' />
<SoupDisable letter='F' />
<SoupButton letter='C' fx={} />
<SoupButton letter='L' fx={} />
<SoupButton letter='I' fx={} />
<SoupButton letter='M' fx={} />
<SoupButton letter='B' fx={} />

{/* FILA 4 */}
<SoupButton letter='A' fx={} />
<SoupDisable letter='D' />
<SoupButton letter='R' fx={} />
<SoupButton letter='E' fx={} />
<SoupButton letter='A' fx={} />
<SoupButton letter='D' fx={} />
<SoupDisable letter='J' />
<SoupDisable letter='O' />
<SoupDisable letter='Z' />
<SoupDisable letter='E' />

{/* FILA 5 */}
<SoupButton letter='W' fx={} />
<SoupDisable letter='X' />
<SoupButton letter='S' fx={} />
<SoupButton letter='I' fx={} />
<SoupButton letter='N' fx={} />
<SoupButton letter='G' fx={} />
<SoupButton letter='D' fx={} />
<SoupButton letter='R' fx={} />
<SoupButton letter='U' fx={} />
<SoupButton letter='N' fx={} />

{/* FILA 6 */}
<SoupDisable letter='M' />
<SoupDisable letter='V' />
<SoupDisable letter='F' />
<SoupDisable letter='J' />
<SoupDisable letter='Y' />
<SoupDisable letter='U' />
<SoupButton letter='A' fx={} />
<SoupDisable letter='W' />
<SoupButton letter='J' fx={} />
<SoupDisable letter='C' />

{/* FILA 7 */}
<SoupDisable letter='M' />
<SoupDisable letter='G' />
<SoupDisable letter='H' />
<SoupButton letter='C' fx={} />
<SoupDisable letter='E' />
<SoupDisable letter='X' />
<SoupButton letter='N' fx={} />
<SoupDisable letter='V' />
<SoupButton letter='U' fx={} />
<SoupDisable letter='C' />

{/* FILA 8 */}
<SoupDisable letter='E' />
<SoupDisable letter='X' />
<SoupDisable letter='P' />
<SoupButton letter='O' fx={} />
<SoupDisable letter='W' />
<SoupDisable letter='P' />
<SoupButton letter='C' fx={} />
<SoupDisable letter='H' />
<SoupButton letter='M' fx={} />
<SoupDisable letter='U' />

{/* FILA 9 */}
<SoupDisable letter='B' />
<SoupDisable letter='J' />
<SoupDisable letter='V' />
<SoupButton letter='O' fx={} />
<SoupDisable letter='S' />
<SoupDisable letter='H' />
<SoupButton letter='E' fx={} />
<SoupDisable letter='U' />
<SoupButton letter='P' fx={} />
<SoupDisable letter='Y' />

{/* FILA 10 */}
<SoupDisable letter='X' />
<SoupDisable letter='E' />
<SoupDisable letter='H' />
<SoupButton letter='K' fx={} />
<SoupDisable letter='W' />
<SoupDisable letter='L' />
<SoupDisable letter='A' />
<SoupDisable letter='P' />
<SoupDisable letter='J' />
<SoupDisable letter='M' />


			
		</Stack>
	)
}
