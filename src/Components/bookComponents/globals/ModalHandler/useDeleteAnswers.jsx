import { FrontBackContext } from '@/Context/FrontBackContext'
import { useContext } from 'react'

export default function useDeleteAnswers({ exercise }) {
	const { deleteAnswers } = useContext(FrontBackContext)

	const handleDelete = async (event) => {
		event.preventDefault()

		const response = await deleteAnswers(exercise)
		return response
	}

	return { handleDelete }
}
