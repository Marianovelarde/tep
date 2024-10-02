import usePostAnswers from '@/Components/bookComponents/globals/ModalHandler/usePostAnswers'
import { Stack } from '@mui/material'
import ModalStyle from '../Exercises/ModalStyle'
import { useEffect } from 'react'

export default function FormPostToDB({
	children,
	formId,
	objectAnswers,
	exerciseNum,
	isScrollYNeeded
}) {
	const { handlePostAnswers } = usePostAnswers({
		exerciseNum: exerciseNum,
		objectAnswers: objectAnswers,
	})

	useEffect(() => {
		console.log('Student Answers = ', objectAnswers)
	}, [objectAnswers])

	return (
		<Stack sx={isScrollYNeeded ? ModalStyle.stackContainerScroll : null}>
			<form id={formId} onSubmit={handlePostAnswers}>
				{children}
			</form>
		</Stack>
	)
}
