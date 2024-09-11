/* 
    MODO DE USO

    objectAnswers es un objeto que contiene las respuestas del estudiante. Ej
        {
            "book": "a1",
            "chapter": "1",
            "exerciseNum": "3",
            "studentAnswers": {
                "1": ...
            }
*/
import { FrontBackContext } from '@/utils/FrontBackContext'
import { useContext } from 'react'
import { useParams } from 'react-router-dom'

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
		console.log(answers)

		const response = await postAnswers(answers)
		console.log(response)
	}

    return { handleSubmit }
}
