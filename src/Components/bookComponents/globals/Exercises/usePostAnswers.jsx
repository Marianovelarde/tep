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
import { FrontBackContext } from '@/utils/FrontBackContext'
import { useContext } from 'react'

export default function usePostAnswers({  exercise, objectAnswers }) {

	const { book, unit, postAnswers } = useContext(FrontBackContext)

	const handleSubmit = async (event) => {
		event.preventDefault()
		
		const answers = {
			book: book,
			chapter: unit,
			exerciseNum: exercise,
			studentAnswers: objectAnswers
		}
		console.log("respuestas del usuario",answers)

		const response = await postAnswers(answers)
		console.log("NET", response)

		try {
            const response = await postAnswers(answers)
            console.log("NET", response)
        } catch (error) {
            console.error('Error posting answers:', error)
        }
	}

    return { handleSubmit }
}
