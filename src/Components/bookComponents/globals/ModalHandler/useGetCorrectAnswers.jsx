import { FrontBackContext } from '@/Context/FrontBackContext'
import { useContext } from 'react'

export default function useGetCorrectAnswers({ exerciseNum }) {
	const { getCorrectAnswers } = useContext(FrontBackContext)

	const handleGetCorrectAnswers = async (event) => {
		event.preventDefault()

		const response = await getCorrectAnswers(exerciseNum)
		console.log('Correct answers:', response);
		
		return response

	}

	const handleGetThisCorrectAnswers = async (event) => {
		event.preventDefault()

		const answer = () => {
			let num = 0
			return num++
		}
		const answerNum =  answer()
		console.log('Answer number:', answerNum);
		

		const response = await handleGetThisCorrectAnswers(exerciseNum, answerNum)
		console.log('This Correct answers:', response);
		
		return response

	}

	return { handleGetCorrectAnswers, handleGetThisCorrectAnswers }
}
