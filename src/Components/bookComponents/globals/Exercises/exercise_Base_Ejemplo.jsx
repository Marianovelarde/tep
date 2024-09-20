/* 

--- COPIA DEL WHATSAPP ---

*Equipo libros*

Para la lógica se puede hacer como les sea mejor mientras que el resultado final sea el objeto answers y se implemente el FromPostDB y lo requerido en este archivo
'src/Components/bookComponents/globals/Exercises/exercise_Base_Ejemplo.jsx'
En la unidad 3 tengo varios ejercicios con custom hooks que pueden reutilizarse


Para estilos se puede usar Material-UI o css, el que le sea más cómodo
En este archivos hay algunos estilos que se pueden reutilizar para los sx de Material-UI
'src/Components/bookComponents/globals/Exercises/ModalStyle.js'


*Tareas pendientes:*

_Referencias:_
- _Lógica_ es el manejo de los datos del ejercicio, como se envían al back y como se reciben, o sea sí hay una línea para llenar debe haber un input que use el setAnswer para hacer cambios en el objeto answers, del resto se encarga el componente formPostDB
- _Maquetación_ es el diseño del ejercicio, como se ve, los estilos, las imágenes, etc, o sea todo lo visual

_Maquetación + Lógica de los ejercicios_ *Prioridad alta*

- Unidad 4 - ver modales en figma. 
excepto el exercise-1 que ya esta hecho con lógica incluida


_Logica del ejercicio_

- Unidad 1
- Unidad 2
- Unidad 3
- Unidad 5 (excepto el exercise-1 que ya esta hecho)
- Unidad 6
- Unidad 7
- Unidad 8
- Unidad 9
- Unidad 10
- *Unidad 11  Prioridad alta*
- *Unidad 12  Prioridad alta*

Nota: algunas unidades solo hay que modificar la estructura básica y adaptar el envio de respuestas para que use el objeto answers
*/

/* 
Para ver el ejercicio en el deploy

estructura: http://localhost:5173/book/{libro}/{unidad}/{pagina}
ejemplo: http://localhost:5173/book/A1/unit-3/page-1

también se puede acceder desde el rol de alumno en el login
click en ver contenido del libro

 */

import { useState } from 'react'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'

/* 
También revisar que los datos esten bien en en src/Routes/utils/getA1Pages.jsx
Ejemplo:
'unit-n': {
			'page-1': {
				firstPage: 	exercises: [ // pagina de la izquierda
						{
							element: 'exercise-1',  // número del ejercicio
							title: 'nuevo titulo', // titulo del ejercicio
						},
						...
					],
				secondPage: { // pagina de la derecha
				},
			},
            ...
        }

Sí esta así, cambiar el número y titulo al correspondiente al ejercicio
	{ element: 'exercise-1', title: 'Answer question page 2' },

 */

// Requerido
// id para el formulario,
// estructura libro-unidad-pagina-ejercicio
const formId = 'a1-u5-p1-e1'

// Requerido
// numero de ejercicio y titulo
const exerciseNum = 1 //
const exerciseTitle = '1.- Vocabulary'

// Requerido - no es factorizable
export default function BasicModal({ exercise }) {
	const [open, setOpen] = useState(false)
	const handleClose = () => setOpen(false)
	const handleClick = () => setOpen(true)

	return (
		<ModalContainer
			open={open}
			handleClick={handleClick}
			handleClose={handleClose}
			exerciseTitle={exerciseTitle}
			exercise={exercise}
			Content={Content}
			formId={formId}
			exerciseNum={exerciseNum}
		/>
	)
}

// Requerido
const Content = () => {
	//	variables para ejercicio

	// Requerido
	// Objeto con respuestas del estudiante a entregar al back

	const [answers, setAnswers] = useState({
		1: '',
		2: '',
		3: '',
		4: '',
		5: '',
		6: '',
		7: '',
		8: '',
		9: '',
		10: '',
		//       misma estructura para más ejercicio, solo cambiar número
	})

	return (
		// Requerido
		// formulario para envio de respuestas al back
		// Reemplaza el contenedor principal del ejercicio, ya tiene un estilo de Stack con scroll incluido
		// También tiene un control con console.log de las respuestas del estudiante
		<FormPostToDB
			formId={formId}
			objectAnswers={answers}
			exerciseNum={exerciseNum}
		>
			{/*
				contenido del ejercicio
			*/}

		</FormPostToDB>
		// al clickear el boton Send en el modal envia las respuesta, pero la base de datos es algo lenta,
		// a veces responde rápido, otras hay que esperar bastante, la respuesta la ven en la consola del navegador
	)
}
