// Modo de uso
// element es el nombre del archivo donde se va a poner el modal más el boton
// si la pagina no tiene ejercicios poner null
// los archivos van en: src/Components/bookComponents/globals/Exercises/A1/unit-x/page-x/exercise-1
// ERORES: Failed to fetch dynamically imported module: http://localhost:5173/src/Components/bookComponents/globals/Exercises/A2/unit-1/page-2/exercise-1?import
// Si da este error es porque el modal o todavia no esta o no esta en la carpeta correcta
export const getA1Pages = () => {
	const pages = {
		'unit-1': {
			'page-1': {
				firstPage: null,
				secondPage: null
			},
			'page-2': {
				firstPage: {
					exercises: [
						{
							element: 'exercise-2',
							title: 'Vocabulary Exercise',
						},
						{ element: 'exercise-3', title: 'Grammar Exercise' },
					],
				},
				secondPage: {
					exercises: [
						{ element: 'exercise-4', title: 'Introduce Yourself' }
						
					],
				},
			},
			'page-3': {
				firstPage: {
					exercises: [
						{ element: 'exercise-6', title: 'Nationalities and countries' }
					],
				},
				secondPage: {
					exercises: [
						{ element: 'exercise-7', title: 'Grammar Exercise:' },
						{ element: 'exercise-8', title: 'Pronunciation Exercise: Stressed Syllables' },
					],
				},
			},
			'page-4': {
				firstPage: {
					exercises: [
						{ element: 'exercise-9', title: 'Reading Activity: Comprehension Questions' }
					],
				},
				secondPage: {
					exercises: [
						{ element: 'exercise-10', title: 'Listening Exercise: Identify Nationalities' },
						{ element: 'exercise-11', title: 'People You Know' },
					],
				},
			},
			'page-5': {
				firstPage: {
					exercises: [
						{ element: 'exercise-1', title: 'Greetings and Introductions' }
					],
				},
				secondPage: null
			},
		},

		'unit-2': {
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

		'unit-3': {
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
			'page-4': {
				firstPage: {
					exercises: [
						{ element: 'exercise-1', title: 'Match the routines page 4' },
						{ element: 'exercise-1', title: 'Answer question page 4' },
					],
				},
				secondPage: {
					exercises: [
						{ element: 'exercise-1', title: 'Match the routines page 4' },
						{ element: 'exercise-1', title: 'Answer question page 4' },
					],
				},
			},
			'page-5': {
				firstPage: {
					exercises: [
						{ element: 'exercise-1', title: 'Match the routines page 5' },
						{ element: 'exercise-1', title: 'Answer question page 5' },
					],
				},
				secondPage: {
					exercises: [
						{ element: 'exercise-1', title: 'Match the routines page 5' },
						{ element: 'exercise-1', title: 'Answer question page 5' },
					],
				},
			},
			'page-6': {
				firstPage: {
					exercises: [
						{ element: 'exercise-1', title: 'Match the routines page 6' },
						{ element: 'exercise-1', title: 'Answer question page 6' },
					],
				},
				secondPage: null
			},
		}, 
		
		'unit-4': {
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
			'page-4': {
				firstPage: {
					exercises: [
						{ element: 'exercise-1', title: 'Match the routines page 4' },
						{ element: 'exercise-1', title: 'Answer question page 4' },
					],
				},
				secondPage: {
					exercises: [
						{ element: 'exercise-1', title: 'Match the routines page 4' },
						{ element: 'exercise-1', title: 'Answer question page 4' },
					],
				},
			},
			'page-5': {
				firstPage: {
					exercises: [
						{ element: 'exercise-1', title: 'Match the routines page 5' },
						{ element: 'exercise-1', title: 'Answer question page 5' },
					],
				},
				secondPage: {
					exercises: [
						{ element: 'exercise-1', title: 'Match the routines page 5' },
						{ element: 'exercise-1', title: 'Answer question page 5' },
					],
				},
			},
			'page-6': {
				firstPage: {
					exercises: [
						{ element: 'exercise-1', title: 'Match the routines page 6' },
						{ element: 'exercise-1', title: 'Answer question page 6' },
					],
				},
				secondPage: {
					exercises: [
						{ element: 'exercise-1', title: 'Match the routines page 6' },
						{ element: 'exercise-1', title: 'Answer question page 6' },
					],
				},
			},


			'page-7': {
				firstPage: {
					exercises: [
						{ element: 'exercise-1', title: 'Match the routines page 7' },
						{ element: 'exercise-1', title: 'Answer question page 7' },
					],
				},
				secondPage: {
					exercises: [
						{ element: 'exercise-1', title: 'Match the routines page 7' },
						{ element: 'exercise-1', title: 'Answer question page 7' },
					],
				},
			},
			'page-8': {
				firstPage: {
					exercises: [
						{ element: 'exercise-1', title: 'Match the routines page 8' },
						{ element: 'exercise-1', title: 'Answer question page 8' },
					],
				},
				secondPage: {
					exercises: [
						{ element: 'exercise-1', title: 'Match the routines page 8' },
						{ element: 'exercise-1', title: 'Answer question page 8' },
					],
				},
			},
			'page-9': {
				firstPage: {
					exercises: [
						{ element: 'exercise-1', title: 'Match the routines page 9' },
						{ element: 'exercise-1', title: 'Answer question page 9' },
					],
				},
				secondPage: null,
			},
			'page-10': {
				firstPage: {
					exercises: [
						{ element: 'exercise-1', title: 'Match the routines page 9' },
						{ element: 'exercise-1', title: 'Answer question page 9' },
					],
				},
				secondPage: null,
			},
		}, 
		
		'unit-5': {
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
		
		'unit-6': {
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
		
		'unit-7': {
			'page-1': {
				firstPage: null,
					
				
				secondPage: {
					exercises: [
						{ element: 'exercise-2', title: 'Speak up!' },
					],
				},
			},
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
			'page-4': {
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
		
		'unit-8': {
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
		
		'unit-9': {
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
		
		'unit-10': {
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
		
		'unit-11': {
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
		
		'unit-12': {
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
