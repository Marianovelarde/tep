import usePostAnswers from '@/Components/bookComponents/globals/ModalHandler/usePostAnswers'

export default function FormPostToDB({
	children,
	formId,
	objectAnswers,
	exerciseNum,
}) {
	const { handlePostAnswers } = usePostAnswers({
		exerciseNum: exerciseNum,
		objectAnswers: objectAnswers,
	})

	return (
		<form id={formId} onSubmit={handlePostAnswers}>
			{children}
		</form>
	)
}
