import CloseIcon from '@mui/icons-material/Close'
import { IconButton } from '@mui/material'
import { useContext, useEffect } from 'react'
import styles from './ModalExercises.module.css'
import StartAgainButton from './ModalButtons/StartAgainButton'
import ShowAnswersButton from './ModalButtons/ShowAnswersButton'
import SendButton from './ModalButtons/SendButton'
import { FormContext } from '../bookComponents/globals/Exercises/utils/FormContext'

const ModalExercises = ({ close, Content, exerciseTitle, formId }) => {
	const { reset } = useContext(FormContext)

	useEffect(() => {
		return () => reset()
	}, [])

	// temporal hasta que este el estado global
	const student = true
	return (
		<div className={styles.container}>
			<div className={styles.header}>
				<IconButton
					className={styles.closeContainer}
					sx={{ padding: '0px' }}
					onClick={close}
				>
					<CloseIcon sx={{ color: '#fff' }} />
				</IconButton>
			</div>
			<div className={styles.main}>
				<h1 className={styles.exerciseTitle}>{exerciseTitle}</h1>
				{/* <Content /> */}
				
			</div>
			<div className={styles.footer}>
				{student ? <StartAgainButton /> : <ShowAnswersButton />}
				{student && <SendButton formId={formId} />}
			</div>
		</div>
	)
}

export default ModalExercises
