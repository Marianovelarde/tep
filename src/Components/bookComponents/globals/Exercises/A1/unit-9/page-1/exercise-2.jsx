import { useState } from 'react'
import ParagraphModal from '@/Components/bookComponents/globals/ParagraphModal'
import { ModalStyle } from '../../../ModalStyle'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import SearchWords from './searchWords'

const formId = 'a1-u5-p2-e2'
const exerciseNum = 2
const exerciseTitle = '2.- Word search'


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
		11: '',
		12: '',
		13: '',
		14: '',
		15: '',
		16: '',
		17: '',
		18: '',
		19: '',
		20: ''
	}) 

	return (
		<FormPostToDB
			formId={formId}
			objectAnswers={answers}
			exerciseNum={exerciseNum}
			isScrollYNeeded={true}
		>
			<ParagraphModal>
					Instructions: Find the words from the vocabulary list in the grid below.
				
			</ParagraphModal>
			<SearchWords answers={answers} setAnswers={setAnswers} />
		</FormPostToDB>
	)
}
