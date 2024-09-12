import usePostAnswers from '@/Components/bookComponents/globals/ModalHandler/usePostAnswers'

export default function FormPostToDB({
	children,
	formId,
	objectAnswers,
	exercise,
}) {
	const { handlePostAnswers } = usePostAnswers({
		exercise: exercise,
		objectAnswers: objectAnswers,
	})

	return (
		<form id={formId} onSubmit={handlePostAnswers}>
			{children}
		</form>
	)
}
