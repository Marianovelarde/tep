import { FrontBackContext } from '@/Context/FrontBackContext'
import { useContext } from 'react'

export default function useDeleteAnswers({ exerciseNum }) {
	const { deleteAnswers } = useContext(FrontBackContext)

	const handleDelete = async (event) => {
		event.preventDefault()

		const response = await deleteAnswers(exerciseNum)
		console.log('Delete exercise')

		return response
	}

	return { handleDelete }
}
