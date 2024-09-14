import { FrontBackContext } from '@/Context/FrontBackContext'
import { useContext, useState } from 'react'

export default function useGetCorrectAnswers({ exerciseNum }) {
	const { getCorrectAnswers, getThisCorrectAnswer } = useContext(FrontBackContext)
	const [answerNum, setAnswerNum] = useState(1)

	const handleGetCorrectAnswers = async () => {
		// event.preventDefault()

		const response = await getCorrectAnswers(exerciseNum)
		// console.log('Correct answers:', response);
		
		return response

	}

	const handleGetThisCorrectAnswers = async () => {
		// event.preventDefault()

		setAnswerNum(()=> answerNum + 1)
		
		// console.log('Answer number:', answerNum);
		
		try {
			const response = await getThisCorrectAnswer(exerciseNum, answerNum)
			// console.log('This Correct answers:', response);
			return response
		} catch (error) {
			console.log('Error:', error);
		}
	}

	return { handleGetCorrectAnswers, handleGetThisCorrectAnswers }
}
