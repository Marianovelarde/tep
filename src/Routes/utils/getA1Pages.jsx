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
				secondPage: null,
			},
			'page-2': {
				firstPage: {
					exercises: [
						{
							element: 'exercise-2',
							title: '2.- Vocabulary Exercise',
						},
						{ element: 'exercise-3', title: '3.- Grammar Exercise' },
					],
				},
				secondPage: {
					exercises: [
						{ element: 'exercise-4', title: '4.- Introduce Yourself' },
					],
				},
			},
			'page-3': {
				firstPage: {
					exercises: [
						{ element: 'exercise-6', title: '6.- Nationalities and countries' },
					],
				},
				secondPage: {
					exercises: [
						{ element: 'exercise-7', title: '7.- Grammar Exercise:' },
						{
							element: 'exercise-8',
							title: '8.- Pronunciation Exercise: Stressed Syllables',
						},
					],
				},
			},
			'page-4': {
				firstPage: {
					exercises: [
						{
							element: 'exercise-9',
							title: '9.- Reading Activity: Comprehension Questions',
						},
					],
				},
				secondPage: {
					exercises: [
						{
							element: 'exercise-10',
							title: '10.- Listening Exercise: Identify Nationalities',
						},
						{ element: 'exercise-11', title: '11.- People You Know' },
					],
				},
			},
			'page-5': {
				firstPage: {
					exercises: [
						{ element: 'exercise-1', title: '1.- Greetings and Introductions' },
					],
				},
				secondPage: null,
			},
		},

		'unit-2': {
			'page-1': {
				firstPage: null,
				secondPage: {
					exercises: [
						{ element: 'exercise-1', title: '1.- Vocabulary Exercise' },
						{ element: 'exercise-2', title: '2.- Speaking: conversation' },
					],
				},
			},
			'page-2': {
				firstPage: {
					exercises: [
						{
							element: 'exercise-3a',
							title: '3a.- Grammar Focus: it’s/it’s not',
						},
						{
							element: 'exercise-3b',
							title: '3b.- Grammar Focus: it’s/it’s not',
						},
					],
				},
				secondPage: null,
			},
			'page-3': {
				firstPage: {
					exercises: [
						{
							element: 'exercise-4',
							title: '4.- Replace the Nouns with the Correct Personal Pronouns',
						},
						{
							element: 'exercise-5',
							title: '5.- Choose the Correct Possessive Adjective',
						},
					],
				},
				secondPage: {
					exercises: [
						{
							element: 'exercise-6',
							title: '6.- Possessions and Common Objects',
						},
					],
				},
			},
			'page-4': {
				firstPage: {
					exercises: [{ element: 'exercise-7', title: '7.- Writing exercise' }],
				},
				secondPage: null,
			},
			'page-5': {
				firstPage: {
					exercises: [
						{
							element: 'exercise-9',
							title: '11.- Listening Exercise: Numbers and Objects',
						},
					],
				},
				secondPage: null,
			},
			'page-6': {
				firstPage: {
					exercises: [
						{
							element: 'exercise',
							title: 'Describing a photo: saying where things are',
						},
					],
				},
			},
		},

		'unit-3': {
			'page-1': {
				firstPage: null,
				secondPage: {
					exercises: [
						{
							element: 'exercise-1',
							title: '1.- Vocabulary exercise: match food with quantities',
						},
						{
							element: 'exercise-2',
							title: '2.- Speaking: What do you have for breakfast? ',
						},
					],
				},
			},
			'page-2': {
				firstPage: {
					exercises: [
						{
							element: 'exercise-3',
							title: '3.- Reading: Meals of the day',
						},
					],
				},
				secondPage: null,
			},
			'page-3': {
				firstPage: {
					exercises: [
						{ element: 'exercise-4.1', title: '4.1. - Grammar Focus:' },
						{ element: 'exercise-4.2', title: '4.2. - Grammar Focus:' },
					],
				},
				secondPage: {
					exercises: [
						{ element: 'exercise-5', title: '5.- Writing Exercise' },
						{
							element: 'exercise-7',
							title: '7.- Listening Exercise: Identify Food Items',
						},
					],
				},
			},
			'page-4': {
				firstPage: {
					exercises: [
						{
							element: 'exercise-8',
							title: '8.- Vocabulary Exercise: foods and Frequency',
						},
					],
				},
				secondPage: {
					exercises: [
						{
							element: 'exercise-9',
							title: '9.- Common Adverbs of Frequency',
						},
					],
				},
			},
			'page-5': {
				firstPage: {
					exercises: [
						{
							element: 'exercise-10',
							title: '10.- Listening Exercise: Mealtime Conversations',
						},
					],
				},
				secondPage: {
					exercises: [{ element: 'exercise-11', title: '1.- At the Café' }],
				},
			},
			'page-6': {
				firstPage: null,
				secondPage: null,
			},
		},

		'unit-4': {
			'page-1': {
				firstPage: null,
				secondPage: {
					exercises: [
						{ element: 'exercise-1', title: '1.- Vocabulary: Action verbs' },
						{
							element: 'exercise-2',
							title: '2.- Speaking: Tell me about your family',
						},
					],
				},
			},
			'page-2': {
				firstPage: null,
				secondPage: null,
			},
			'page-3': {
				firstPage: {
					exercises: [
						{
							element: 'exercise-3-a',
							title: '3.a. - Grammar exercise: Present simple tense',
						},
						{
							element: 'exercise-3-b',
							title: '3.b. - Grammar exercise: Present simple tense',
						},
					],
				},
				secondPage: {
					exercises: [
						{
							element: 'exercise-3-c',
							title: '3.c. - Grammar exercise: Present simple tense',
						},
						{
							element: 'exercise-4',
							title: '4.- Pronunciation exercise: sentence stress',
						},
					],
				},
			},
			'page-4': {
				firstPage: {
					exercises: [
						{
							element: 'exercise-5',
							title: '5.- Listening activity: Daily Routines',
						},
						{
							element: 'exercise-6',
							title: '6-Writing exercise: Personal daily activities',
						},
					],
				},
				secondPage: null,
			},
			'page-5': {
				firstPage: {
					exercises: [
						{
							element: 'exercise-10',
							title:
								'10.- Fill in the blanks with the corresponding family members',
						},
					],
				},
				secondPage: {
					exercises: [
						{
							element: 'exercise-12',
							title: '12.- Reading Activity: family descriptions',
						},
					],
				},
			},
			'page-6': {
				'page-1': {
					firstPage: null,
					secondPage: null,
				},
				secondPage: {
					exercises: [
						{
							element: 'exercise-13',
							title: '13.- Complete with the corresponding adjective',
						},
						{
							element: 'exercise-14',
							title: '14.- Speaking activity: introducing family',
						},
					],
				},
			},

			'page-7': {
				firstPage: {
					exercises: [
						{ element: 'exercise-15', title: '15.- Ask and talk about photos' },
					],
				},
				secondPage: null,
			},
			'page-8': {
				firstPage: null,
				secondPage: null,
			},
			'page-9': {
				firstPage: null,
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
				firstPage: null,
				secondPage: {
					exercises: [
						{ element: 'exercise-1', title: '1.- Vocabulary ', id: 1 },
					],
				},
			},
			'page-2': {
				firstPage: null,
				secondPage: {
					exercises: [
						{ element: 'exercise-2', title: '4.a.- Practice exercises', id: 2 },
						{ element: 'exercise-3', title: '4.b.- Practice exercises', id: 3 },
						{ element: 'exercise-4', title: '4.c.- Practice exercises', id: 4 },
					],
				},
			},
			'page-3': {
				firstPage: {
					exercises: [
						{ element: 'exercise-5', title: '6.- Reading activity', id: 5 },
					],
				},
				secondPage: {
					exercises: [
						{ element: 'exercise-6', title: '7.- Writing exercise', id: 6 },
					],
				},
			},
			'page-4': {
				firstPage: {
					exercises: [
						{ element: 'exercise-7', title: '8.a.- Ask about', id: 7 },
						{ element: 'exercise-8', title: '8.b.- Ask about', id: 8 },
					],
				},
				secondPage: {
					exercises: [
						{ element: 'exercise-9', title: '10.- Reading activity', id: 9 },
					],
				},
			},
			'page-5': {
				firstPage: null,
				secondPage: null,
			},
		},

		'unit-6': {
			'page-1': {
				firstPage: null,
				secondPage: {
					exercises: [
						{ element: 'exercise-1', title: '1.- Vocabulary exercise', id: 1 },
					],
				},
			},
			'page-2': {
				firstPage: null,
				secondPage: {
					exercises: [
						{ element: 'exercise-2', title: '4.a.- Practice exercise', id: 2 },
						{ element: 'exercise-3', title: '4.b.- Practice exercise', id: 3 },
						{ element: 'exercise-4', title: '4.c.- Practice exercise', id: 4 },
					],
				},
			},
			'page-3': {
				firstPage: {
					exercises: [
						{ element: 'exercise-5', title: '6.- Reading activity', id: 5 },
					],
				},
				secondPage: {
					exercises: [
						{ element: 'exercise-6', title: '7.- Writing exercise', id: 6 },
					],
				},
			},
			'page-4': {
				firstPage: {
					exercises: [
						{ element: 'exercise-7', title: '9.- Listening exercise', id: 7 },
						{ element: 'exercise-8', title: '10.- Vocabulary exercise', id: 8 },
					],
				},
				secondPage: {
					exercises: [
						{ element: 'exercise-9', title: '11.a.- Grammar excercise', id: 9 },
						{
							element: 'exercise-10',
							title: '11.b.- Grammar excercise',
							id: 10,
						},
					],
				},
			},
			'page-5': {
				firstPage: {
					exercises: [
						{
							element: 'exercise-11',
							title: '13.- Listening exercise',
							id: 11,
						},
					],
				},
				secondPage: null,
			},
		},

		'unit-7': {
			'page-1': {
				firstPage: null,

				secondPage: {
					exercises: [{ element: 'exercise-2', title: '2.- Speak up!' }],
				},
			},
			'page-2': {
				firstPage: null,
				secondPage: {
					exercises: [
						{
							element: 'exercise-4',
							title:
								'4.- Complete the sentences with the correct word in parenthesis.',
						},
						{ element: 'exercise-5', title: '5.- Vocabulary Focus' },
					],
				},
			},
			'page-3': {
				firstPage: {
					exercises: [
						{
							element: 'exercise-6',
							title:
								'6.- Label the vocabulary words related to shopping and fashion with the correct images.',
						},
					],
				},
				secondPage: null,
			},

			'page-4': {
				firstPage: {
					exercises: [
						{ element: 'exercise-7', title: '7. Grammar Plus' },
						{ element: 'exercise-8', title: '8. Listening' },
					],
				},
				secondPage: null,
			},
			'page-5': {
				firstPage: null,
				secondPage: {
					exercises: [{ element: 'exercise-9', title: '9. Reading' }],
				},
			},
			'page-6': {
				firstPage: null,
				secondPage: null,
			},
		},

		'unit-8': {
			'page-1': {
				firstPage: null,

				secondPage: {
					exercises: [
						{ element: 'exercise-1', title: '1.- Listen and practice' },
					],
				},
			},
			'page-2': {
				firstPage: null,
				secondPage: {
					exercises: [
						{
							element: 'exercise-2',
							title: '3.- Read the following conversation...',
						},
					],
				},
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
				firstPage: {
					exercises: [
						{
							element: 'exercise-3',
							title:
								'ACTIVITY: COMPLETE THE SENTENCES WITH THE SIMPLE PAST TENSE OF THE VERBS IN BRACKETS',
						},
					],
				},
				secondPage: null,
			},
			'page-6': {
				firstPage: {
					exercises: [
						{ element: 'exercise-4', title: 'READING COMPREHENSION' },
						{ element: 'exercise-5', title: 'READING COMPREHENSION' },
					],
				},
				secondPage: null,
			},
		},

		'unit-9': {
			'page-1': {
				firstPage: null,
				secondPage: {
					exercises: [
						{ element: 'exercise-1', title: '1.- Speak up!' },
						{
							element: 'exercise-2',
							title: '2.- Word search',
						},
					],
				},
			},
			'page-2': {
				firstPage: null,
				secondPage: {
					exercises: [
						{ element: 'exercise-1', title: '4.- Activity 1: True or false' },
					],
				},
			},
			'page-3': {
				firstPage: {
					exercises: [
						{
							element: 'exercise-1',
							title: '4.- Use the vocabulary words to complete the sentences.',
						},
						{
							element: 'exercise-5',
							title: '5.- Listening Activity: Weather and Seasons Tour',
						},
					],
				},
				secondPage: {
					exercises: [{ element: 'exercise-6', title: '6.- Speak up!' }],
				},
			},
		},

		'unit-10': {
			'page-1': {
				firstPage: null,
				secondPage: null,
			},

			'page-2': {
				firstPage: {
					exercises: [
						{ element: 'exercise-1', title: '2.- Conversation' },
						{ element: 'exercise-2', title: '3.- Fill in the blanks activity' },
					],
				},
				secondPage: {
					// eslint-disable-next-line no-sparse-arrays
					exercises: [{ element: 'exercise-3', title: '4.-Speak up!' }, ,],
				},
			},
			'page-3': {
				firstPage: {
					exercises: [{ element: 'exercise-4', title: '5.- Grammar focus' }],
				},
				secondPage: {
					exercises: [
						{ element: 'exercise-5', title: '6.- Listening' },
						{
							element: 'exercise-6',
							title: '7.- Match the descriptions with the correct picture',
						},
					],
				},
			},
			'page-4': {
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
				secondPage: {
					exercises: [
						{ element: 'exercise-1', title: '3.- Practice exercises' },
					],
				},
			},
			'page-3': {
				firstPage: {
					exercises: [
						{ element: 'exercise-4.1', title: '4.1.- Reading' },
						{ element: 'exercise-4.2', title: '4.2.- Reading' },
					],
				},
				secondPage: {
					exercises: [{ element: 'exercise-4.3', title: '4.3.- Reading' }],
				},
			},
			'page-4': {
				firstPage: {
					exercises: [
						{ element: 'exercise-5', title: '5.- Practice exercises' },
						{ element: 'exercise-6', title: '6.- Grammar focus' },
					],
				},
				secondPage: null,
			},
			'page-5': {
				firstPage: {
					exercises: [{ element: 'exercise-7', title: '7.- Listening' }],
				},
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

				secondPage: {
					exercises: [{ element: 'exercise-1', title: '2.- Reading' }],
				},
			},
			'page-3': {
				firstPage: null,
				secondPage: null,
			},

			'page-4': {
				firstPage: null,
				secondPage: {
					exercises: [{ element: 'exercise-2', title: '5a.- Word Power' }],
				},
			},

			'page-5': {
				firstPage: {
					exercises: [{ element: 'exercise-3', title: '5b.- Word Power' }],
				},
				secondPage: {
					exercises: [{ element: 'exercise-4', title: '5c.- Word Power' }],
				},
			},
			'page-6': {
				firstPage: {
					exercises: [{ element: 'exercise-5', title: '5d.- Word Power' }],
				},
				secondPage: null,
			},

			'page-7': {
				firstPage: null,
				secondPage: null,
			},
		},
	}
	return pages
}
