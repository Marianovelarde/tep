///Modo de uso:
//Implementar en nuestros componentes execises modal useParams() de la siguiente manera:
//const {unit, book} = useParams()
//mediante destructuring, obtendremos libro y unidad de donde estamos enviando dicho ejercicio.
//Adicionamente a esto, deberemos pasar un id que corresponderá al número de ejercicio que estamos enviando.
//Importaremos la función "SendExcerciseService"
//Y la aplicaremos al submit de formulario pasandolé dichos paramentros
//Ejemplo :
//
// function sendResponses (){
//   SendExcerciseService(book, unit, 1 , responsesForm)
//}
//Estó desparachará una función asincrona que enviará el formulario lleno a backend.
//

import axios from 'axios'
import toast from 'react-hot-toast'

async function SendExcerciseService(book, unit, id, exercises) {
	//  const url = "http://localhost:3000/exercises";
	
    //! » url de prueba local
    const url = 'http://localhost:5173/' 
	const isComplete = Object.values(exercises).every(
		(value) => value !== '' || value !== null,
	) //! » agregado de null

	if (isComplete) {
		try {
            //! » se agrega book
			const response = await axios.post(`${url}/${book}/${unit}`, { 
				id,
				...exercises,
			})
			toast.success('Respuesta enviada exitosamente!')
			console.log('Data:', response.data)
		} catch (error) {
			toast.error('¡Auch! Algo salió mal..')
			console.error('Error:', error)
		}
	} else {
		toast.error('Todos los campos son obligatorios')
	}
}

export default SendExcerciseService
