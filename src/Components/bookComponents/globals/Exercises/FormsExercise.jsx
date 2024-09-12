import { useContext } from 'react'
import usePostAnswers from './usePostAnswers'
import { FrontBackContext } from '@/utils/FrontBackContext'
import { Button } from '@mui/material'

export default function FormsExercise({
	children,
	formId,
	objectAnswers,
	exercise
}) {

	
	const { handleSubmit } = usePostAnswers({
		exercise: exercise,
		objectAnswers: objectAnswers,
	})
	
	return (
		<Button onClick={()=> handleSubmit()}> Send </Button>
		

	)
}
