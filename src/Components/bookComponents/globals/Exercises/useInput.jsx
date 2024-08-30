/* 

	Modo de uso:
	const answersList = { 1: '', 2: '' }
	const [ answers, changeAnswers ] = useInput({ answersList })

	<TextField onChange={(event) => changeAnswers(key, event.target.value)} />

*/

import { useEffect, useState } from 'react'

export default function useInput({ answersList }) {
	const [answers, setAnswer] = useState(answersList)

	const changeAnswers = (questionNumber, value) => {
		setAnswer((prevAnswers) => ({
			...prevAnswers,
			[questionNumber]: value,
		}))
	}

	// control
	/* useEffect(() => {
		console.log(answers)
	}, [answers]) */

	return [ answers, changeAnswers ]
}
