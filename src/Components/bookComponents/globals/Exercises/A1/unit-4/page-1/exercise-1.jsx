import { useState } from 'react'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import { ModalStyle } from '../../../ModalStyle'
import ExerciseAlphabetSoup from './ExerciseAlphabetSoup'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'

const formId = 'a1-u5-p2-e1'
const exerciseNum = 1
const exerciseTitle = '1.- Vocabul ary: Action verbs'


export default function BasicModal({ exercise }) {
	const [open, setOpen] = useState(false)
	const handleClose = () => setOpen(false)
	const handleClick = () => setOpen(true)

	return (
		<ModalContainer
			open={open}
			handleClick={handleClick}
			handleClose={handleClose}
			exerciseTitle={exerciseTitle}
			exercise={exercise}
			Content={Content}
			formId={formId}
			exerciseNum={exerciseNum}
		/>
	)
}

export function Content() {

	const [answers,setAnswers] = useState({
		1: '',
		2: '',
		3: '',
		4: '',
		5: '',
		6: '',
		7: '',
		8: '',
		9: '',
		10: '',
		//       misma estructura para más ejercicio, solo cambiar número
	}) 

	return (
		<FormPostToDB
			formId={formId}
			objectAnswers={answers}
			exerciseNum={exerciseNum}
		>
			<ParagraphModal>
				Look at the words:
				<span style={{ ...ModalStyle.textBold, marginLeft: '.5rem' }}>
					run, jump, play, read, write, climb, sing, dance, draw, cook
				</span>
			</ParagraphModal>

			<ExerciseAlphabetSoup answers={answers} setAnswers={setAnswers} />
		</FormPostToDB>
	)
}
