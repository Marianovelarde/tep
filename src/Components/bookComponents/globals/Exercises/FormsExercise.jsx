import usePostAnswers from './usePostAnswers'

export default function FormsExercise({
	children,
	formId,
	objectAnswers,
	exercise,
}) {
	const { handleSubmit } = usePostAnswers({
		exercise: exercise,
		objectAnswers: objectAnswers,
	})

	return (
		<form id={formId} onSubmit={handleSubmit}>
			{children}
		</form>
	)
}
