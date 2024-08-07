// Modo de uso
// element es el nombre del archivo donde se va a poner el modal más el boton
// si la pagina no tiene ejercicios poner null
// los archivos van en: src/Components/bookComponents/globals/Exercises/A2/unit-x/page-x/exercise-1
// ERORES: Failed to fetch dynamically imported module: http://localhost:5173/src/Components/bookComponents/globals/Exercises/A2/unit-1/page-2/exercise-1?import
// Si da este error es porque el modal o todavia no esta o no esta en la carpeta correcta
export const getA2Pages = () => {
	const pages = {
		'unit-0': {
			'page-1': {
				firstPage: null,
				secondPage: null,
			},
			'page-2': {
				firstPage: null,
				secondPage: null,
			},
			'page-3': {
				firstPage: null,
				secondPage: null,
			},
		},
		// de ejemplo
		'unit-1': {
			'page-1': {
				firstPage: {
					exercises: [
						{ element: 'exercise-1', title: 'Match the routines ' },
						{ element: 'exercise-1', title: 'Answer question ' },
					],
				},
				secondPage: {
					exercises: [
						{ element: 'exercise-1', title: 'Match the routines  ' },
						{
							element: 'exercise-1',
							title: 'Answer question ',
						},
					],
				},
			},
			// de ejemplo
			'page-2': {
				firstPage: {
					exercises: [
						{
							element: 'exercise-1',
							title: 'Match the routines page 2',
						},
						{ element: 'exercise-1', title: 'Answer question page 2' },
					],
				},
				secondPage: {
					exercises: [
						{ element: 'exercise-1', title: 'Match the routines page 2' },
						{ element: 'exercise-1', title: 'Answer question page 2' },
					],
				},
			},
			// de ejemplo
			'page-3': {
				firstPage: {
					exercises: [
						{ element: 'exercise-1', title: 'Match the routines page 3' },
						{ element: 'exercise-1', title: 'Answer question page 3' },
					],
				},
				secondPage: {
					exercises: [
						{ element: 'exercise-1', title: 'Match the routines page 3' },
						{ element: 'exercise-1', title: 'Answer question page 3' },
					],
				},
			},
		},
	}
	return pages
}
