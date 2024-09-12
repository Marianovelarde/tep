import { FrontBackContext } from '@/Context/FrontBackContext'
import { useContext } from 'react'

export default function useGetCorrectAnswers({ exercise }) {
	const { getCorrectAnswers } = useContext(FrontBackContext)

	const handleGetCorrectAnswers = async (event) => {
		event.preventDefault()

		const response = await getCorrectAnswers(exercise)
		return response

	}
	return { handleGetCorrectAnswers }
}
