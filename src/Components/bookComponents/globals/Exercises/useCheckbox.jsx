/* 

	Modo de uso:
	const answersList = { 1: '', 2: '' }
	const [ answers, changeAnswers ] = useInput({ answersList })

	<TextField onChange={(event) => changeAnswers(key, event.target.value)} />

*/

import { useEffect, useState } from 'react'

export default function useCheckbox({ answersList }) {
	const [answers, setAnswer] = useState(answersList)

	const changeAnswers = (item) => {
		setAnswer((prevAnswer) => ({
			...prevAnswer,
			[item]: !prevAnswer[item],
		}))
	}

	// control
	useEffect(() => {
		console.log(answers)
	}, [answers])

	return [ answers, changeAnswers ]
}
