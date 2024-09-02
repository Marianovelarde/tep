import SendExcerciseService from "./SendExerciseService"


export function SendExercisesHandler(e, book, unit, id, answers) {
    e.preventDefault()
    console.log('Se dispara')
    SendExcerciseService(book, unit, id, answers)
    console.log(answers)
}