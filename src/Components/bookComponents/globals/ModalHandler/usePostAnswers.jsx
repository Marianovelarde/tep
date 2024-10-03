/* 
    MODO DE USO

    objectAnswers es un objeto que contiene las respuestas del estudiante. Ej
        {
            "book": "a1",
            "chapter": "1",
            "exerciseNum": "3",
            "studentAnswers": {
                "1": 'abc',
				"2": 'def',
				"3": 'ghi',
				"4": 'jkl',
            }
*/
import { FrontBackContext } from '@/Context/FrontBackContext'
import { useContext } from 'react'

export default function usePostAnswers({ exerciseNum, objectAnswers }) {
	const { book, unit, deleteAnswers, postAnswers } =
		useContext(FrontBackContext)

	const handlePostAnswers = async (event) => {
		event.preventDefault()

		await deleteAnswers(exerciseNum)

		const answers = {
			book: book,
			chapter: unit,
			exerciseNum: exerciseNum,
			studentAnswers: objectAnswers,
		}

	//	console.log('alumno', answers)
		const response = await postAnswers(answers)
		//console.log('respuesta del servidor', response)
	}

	return { handlePostAnswers }
}
