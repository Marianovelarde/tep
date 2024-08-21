/*

		# Modo de uso
		Sobrescribe los valores de un objeto con los valores del boton, en base a un índice.

		const answersList = {
			1: '',
			2: '',
			3: '',
			4: '',
			5: '',
		}

		const [answers, changeAnswers] = useButtonOverwrite(answersList)

		<button onClick={() => changeAnswers(index + 1, nuevo_valor)}> texto </button>
 */


import { useEffect, useState } from 'react'

export default function useButtonOverwrite(answerList) {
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
