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
		// NIGUN ELEMENT ESTA BIEN, CAMBIAR LOS NOMBRES
		'unit-1': {
			'page-1': {
				firstPage: null,
				secondPage: {
					exercises: [{ element: 'exercise-1', title: 'Fill in the blanks' }],
				},
			},
			'page-2': {
				firstPage: {
					exercises: [{ element: 'exercise-1', title: 'Fill in the blanks' }],
				},
				secondPage: null,
			},
			'page-3': {
				firstPage: {
					exercises: [{ element: 'exercise-1', title: 'Fill in the blanks' }],
				},
				secondPage: {
					exercises: [
						{ element: 'exercise-1', title: 'Sentence transformation' },
					],
				},
			},
			'page-4': {
				firstPage: {
					exercises: [{ element: 'exercise-1', title: 'Match the words' }],
				},
				secondPage: {
					exercises: [
						{ element: 'exercise-1', title: 'People who work...' },
						{ element: 'exercise-1', title: 'Do you know anyone...' },
					],
				},
			},
			'page-5': {
				firstPage: {
					exercises: [
						{ element: 'exercise-1', title: 'Read the descriptions...' },
					],
				},
				secondPage: {
					exercises: [{ element: 'exercise-1', title: 'Fill in the blanks' }],
				},
			},
			'page-6': {
				firstPage: null,
				secondPage: {
					exercises: [
						{ element: 'exercise-1', title: 'Fill in the blanks' },
						{ element: 'exercise-1', title: 'Write sentences' },
					],
				},
			},
			'page-7': {
				firstPage: {
					exercises: [{ element: 'exercise-1', title: 'Write questions' }],
				},
				secondPage: null,
			},
			'page-8': {
				firstPage: {
					exercises: [
						{ element: 'exercise-1', title: 'Complete the following email' },
					],
				},
				secondPage: {
					exercises: [{ element: 'exercise-1', title: 'Listening' }],
				},
			},
			'page-9': {
				firstPage: {
					exercises: [{ element: 'exercise-1', title: 'Reading' }],
				},
				secondPage: null,
			},
		},
		'unit-2': {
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
			'page-4': {
				firstPage: null,
				secondPage: null,
			},
			'page-5': {
				firstPage: null,
				secondPage: null,
			},
			'page-6': {
				firstPage: null,
				secondPage: null,
			},
			'page-7': {
				firstPage: null,
				secondPage: null,
			},
		},
		'unit-3': {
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
			'page-4': {
				firstPage: null,
				secondPage: null,
			},
			'page-5': {
				firstPage: null,
				secondPage: null,
			},
		},
		'unit-4': {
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
			'page-4': {
				firstPage: null,
				secondPage: null,
			},
			'page-5': {
				firstPage: null,
				secondPage: null,
			},
			'page-6': {
				firstPage: null,
				secondPage: null,
			},
		},
		'unit-5': {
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
			'page-4': {
				firstPage: null,
				secondPage: null,
			},
			'page-5': {
				firstPage: null,
				secondPage: null,
			},
			'page-6': {
				firstPage: null,
				secondPage: null,
			},
		},
		'unit-6': {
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
			'page-4': {
				firstPage: null,
				secondPage: null,
			},
			'page-5': {
				firstPage: null,
				secondPage: null,
			},
			'page-6': {
				firstPage: null,
				secondPage: null,
			},
			'page-7': {
				firstPage: null,
				secondPage: null,
			},
		},
		'unit-7': {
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
			'page-4': {
				firstPage: null,
				secondPage: null,
			},
			'page-5': {
				firstPage: null,
				secondPage: null,
			},
			'page-6': {
				firstPage: null,
				secondPage: null,
			},
		},
		'unit-8': {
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
			'page-4': {
				firstPage: null,
				secondPage: null,
			},
			'page-5': {
				firstPage: null,
				secondPage: null,
			},
			'page-6': {
				firstPage: null,
				secondPage: null,
			},
		},
		'unit-9': {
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
			'page-4': {
				firstPage: null,
				secondPage: null,
			},
			'page-5': {
				firstPage: null,
				secondPage: null,
			},
			'page-6': {
				firstPage: null,
				secondPage: null,
			},
			'page-7': {
				firstPage: null,
				secondPage: null,
			},
			'page-8': {
				firstPage: null,
				secondPage: null,
			},
		},
		'unit-10': {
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
			'page-4': {
				firstPage: null,
				secondPage: null,
			},
			'page-5': {
				firstPage: null,
				secondPage: null,
			},
			'page-6': {
				firstPage: null,
				secondPage: null,
			},
			'page-7': {
				firstPage: null,
				secondPage: null,
			},
			'page-8': {
				firstPage: null,
				secondPage: null,
			},
		},
		'unit-11': {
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
			'page-4': {
				firstPage: null,
				secondPage: null,
			},
			'page-5': {
				firstPage: null,
				secondPage: null,
			},
			'page-6': {
				firstPage: null,
				secondPage: null,
			},
		},
		'unit-12': {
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
			'page-4': {
				firstPage: null,
				secondPage: null,
			},
			'page-5': {
				firstPage: null,
				secondPage: null,
			},
			'page-6': {
				firstPage: null,
				secondPage: null,
			},
			'page-7': {
				firstPage: null,
				secondPage: null,
			},
			'page-8': {
				firstPage: null,
				secondPage: null,
			},
		},
	}
	return pages
}
