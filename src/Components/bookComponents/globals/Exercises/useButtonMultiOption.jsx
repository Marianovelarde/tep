import { useEffect, useState } from 'react'

export default function useButtonMultiOption(answerList) {
	const [answers, setAnswers] = useState(answerList)

   /*  // control
	useEffect(() => {
		console.log("usebutton control", answers)
	}, [answers])
 */
	const changeAnswers = (index, newValue) => {
		setAnswers((prevAnswers) => ({
			...prevAnswers,
			[index]: newValue,
		}))
	}


	return [answers, changeAnswers]
}
