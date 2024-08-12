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
							title: 'Match Greetings with intention',
						},
						{ element: 'exercise-3', title: 'Formal vs. Informal Address' },
					],
				},
				secondPage: {
					exercises: [
						{ element: 'exercise-4', title: 'Dialogue' },
					],
				},
			},
			'page-3': {
				firstPage: {
					exercises: [
						{ element: 'exercise-6', title: 'Nationalities and countries' },
					],
				},
				secondPage: {
					exercises: [
						{ element: 'exercise-7', title: 'Grammar Exercise' },
						{ element: 'exercise-8', title: 'Pronunciation Exercise: Stressed Syllables' },
					],
				},
			},
		},
	}
	return pages
}
