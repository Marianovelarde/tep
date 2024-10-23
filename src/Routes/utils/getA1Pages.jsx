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
							title: 'Vocabulary Exercise',
						},
						{ element: 'exercise-3', title: 'Grammar Exercise' },
					],
				},
				secondPage: {
					exercises: [
						{ element: 'exercise-4', title: 'Introduce Yourself' },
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
						{ element: 'exercise-7', title: 'Grammar Exercise:' },
						{
							element: 'exercise-8',
							title: 'Pronunciation Exercise: Stressed Syllables',
						},
					],
				},
			},
			'page-4': {
				firstPage: {
					exercises: [
						{
							element: 'exercise-9',
							title: 'Reading Activity: Comprehension Questions',
						},
					],
				},
				secondPage: {
					exercises: [
						{
							element: 'exercise-10',
							title: 'Listening Exercise: Identify Nationalities',
						},
						{ element: 'exercise-11', title: 'People You Know' },
					],
				},
			},
			'page-5': {
				firstPage: {
					exercises: [
						{ element: 'exercise-12', title: 'Greetings and Introductions' },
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
						{ element: 'exercise-1', title: 'Vocabulary Exercise' },
						{ element: 'exercise-2', title: 'Speaking: conversation' },
					],
				},
			},
			'page-2': {
				firstPage: {
					exercises: [
						{
							element: 'exercise-3.1',
							title: 'Grammar Focus: it’s/it’s not',
						},
						{
							element: 'exercise-3.2',
							title: 'Grammar Focus: it’s/it’s not',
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
							title: 'Replace the Nouns with the Correct Personal Pronouns',
						},
						{
							element: 'exercise-5',
							title: 'Choose the Correct Possessive Adjective',
						},
					],
				},
				secondPage: {
					exercises: [
						{
							element: 'exercise-6',
							title: 'Possessions and Common Objects',
						},
					],
				},
			},
			'page-4': {
				firstPage: {
					exercises: [{ element: 'exercise-7', title: 'Writing exercise' }],
				},
				secondPage: null,
			},
			'page-5': {
				firstPage: {
					exercises: [
						{
							element: 'exercise-11',
							title: 'Listening Exercise: Numbers and Objects',
						},
					],
				},
				secondPage: null,
			},
			'page-6': {
				firstPage: {
					exercises: [
						{
							element: 'exercise-12',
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
							title: 'Vocabulary exercise: match food with quantities',
						},
						{
							element: 'exercise-2',
							title: 'Speaking: What do you have for breakfast? ',
						},
					],
				},
			},
			'page-2': {
				firstPage: {
					exercises: [
						{
							element: 'exercise-3',
							title: 'Reading: Meals of the day',
						},
					],
				},
				secondPage: null,
			},
			'page-3': {
				firstPage: {
					exercises: [
						{ element: 'exercise-4.1', title: 'Grammar Focus:' },
						{ element: 'exercise-4.2', title: 'Grammar Focus:' },
					],
				},
				secondPage: {
					exercises: [
						{ element: 'exercise-5', title: 'Writing Exercise' },
						{
							element: 'exercise-7',
							title: 'Listening Exercise: Identify Food Items',
						},
					],
				},
			},
			'page-4': {
				firstPage: {
					exercises: [
						{
							element: 'exercise-8',
							title: 'Vocabulary Exercise: foods and Frequency',
						},
					],
				},
				secondPage: {
					exercises: [
						{
							element: 'exercise-9',
							title: 'Common Adverbs of Frequency',
						},
					],
				},
			},
			'page-5': {
				firstPage: {
					exercises: [
						{
							element: 'exercise-10',
							title: 'Listening Exercise: Mealtime Conversations',
						},
					],
				},
				secondPage: {
					exercises: [{ element: 'exercise-11', title: 'At the Café' }],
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
						{ element: 'exercise-1', title: 'Vocabulary: Action verbs' },
						{
							element: 'exercise-2',
							title: 'Speaking: Tell me about your family',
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
							element: 'exercise-3.1',
							title: 'Grammar exercise: Present simple tense',
						},
						{
							element: 'exercise-3.2',
							title: 'Grammar exercise: Present simple tense',
						},
					],
				},
				secondPage: {
					exercises: [
						{
							element: 'exercise-3.3',
							title: 'Grammar exercise: Present simple tense',
						},
						{
							element: 'exercise-4',
							title: 'Pronunciation exercise: sentence stress',
						},
					],
				},
			},
			'page-4': {
				firstPage: {
					exercises: [
						{
							element: 'exercise-5',
							title: 'Listening activity: Daily Routines',
						},
						{
							element: 'exercise-6',
							title: 'Writing exercise: Personal daily activities',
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
								'Fill in the blanks with the corresponding family members',
						},
					],
				},
				secondPage: {
					exercises: [
						{
							element: 'exercise-12',
							title: 'Reading Activity: family descriptions',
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
							title: 'Complete with the corresponding adjective',
						},
						{
							element: 'exercise-14',
							title: 'Speaking activity: introducing family',
						},
					],
				},
			},

			'page-7': {
				firstPage: {
					exercises: [
						{ element: 'exercise-15', title: 'Ask and talk about photos' },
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
			}
		},

		'unit-5': {
			'page-1': {
				firstPage: null,
				secondPage: {
					exercises: [
						{ element: 'exercise-1', title: 'Vocabulary ', id: 1 },
					],
				},
			},
			'page-2': {
				firstPage: null,
				secondPage: {
					exercises: [
						{ element: 'exercise-4.1', title: 'Practice exercises', id: 2 },
						{ element: 'exercise-4.2', title: 'Practice exercises', id: 3 },
						{ element: 'exercise-4.3', title: 'Practice exercises', id: 4 },
					],
				},
			},
			'page-3': {
				firstPage: {
					exercises: [
						{ element: 'exercise-6', title: 'Reading activity', id: 5 },
					],
				},
				secondPage: {
					exercises: [
						{ element: 'exercise-7', title: 'Writing exercise', id: 6 },
					],
				},
			},
			'page-4': {
				firstPage: {
					exercises: [
						{ element: 'exercise-8.1', title: 'Ask about', id: 7 },
						{ element: 'exercise-8.2', title: 'Ask about', id: 8 },
					],
				},
				secondPage: {
					exercises: [
						{ element: 'exercise-10', title: 'Reading activity', id: 9 },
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
						{ element: 'exercise-1', title: 'Vocabulary exercise', id: 1 },
					],
				},
			},
			'page-2': {
				firstPage: null,
				secondPage: {
					exercises: [
						{ element: 'exercise-4.1', title: 'Practice exercise', id: 2 },
						{ element: 'exercise-4.2', title: 'Practice exercise', id: 3 },
						{ element: 'exercise-4.3', title: 'Practice exercise', id: 4 },
					],
				},
			},
			'page-3': {
				firstPage: {
					exercises: [
						{ element: 'exercise-6', title: 'Reading activity', id: 5 },
					],
				},
				secondPage: {
					exercises: [
						{ element: 'exercise-7', title: 'Writing exercise', id: 6 },
					],
				},
			},
			'page-4': {
				firstPage: {
					exercises: [
						{ element: 'exercise-9', title: 'Listening exercise', id: 7 },
						{ element: 'exercise-10', title: 'Vocabulary exercise', id: 8 },
					],
				},
				secondPage: {
					exercises: [
						{ element: 'exercise-11.1', title: 'Grammar excercise', id: 9 },
						{
							element: 'exercise-11.2',
							title: 'Grammar excercise',
							id: 10,
						},
					],
				},
			},
			'page-5': {
				firstPage: {
					exercises: [
						{
							element: 'exercise-13',
							title: 'Listening exercise',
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
					exercises: [{ element: 'exercise-2', title: 'Speak up!' }],
				},
			},
			'page-2': {
				firstPage: null,
				secondPage: {
					exercises: [
						{
							element: 'exercise-4',
							title:
								'Complete the sentences with the correct word in parenthesis.',
						},
						{ element: 'exercise-5', title: 'Vocabulary Focus' },
					],
				},
			},
			'page-3': {
				firstPage: {
					exercises: [
						{
							element: 'exercise-6',
							title:
								'Label the vocabulary words related to shopping and fashion with the correct images.',
						},
					],
				},
				secondPage: null,
			},

			'page-4': {
				firstPage: {
					exercises: [
						{ element: 'exercise-7', title: 'Grammar Plus' },
						{ element: 'exercise-8', title: 'Listening' },
					],
				},
				secondPage: null,
			},
			'page-5': {
				firstPage: null,
				secondPage: {
					exercises: [{ element: 'exercise-9', title: 'Reading' }],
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
						{ element: 'exercise-1', title: 'Listen and practice' },
					],
				},
			},
			'page-2': {
				firstPage: null,
				secondPage: {
					exercises: [
						{
							element: 'exercise-2',
							title: 'Read the following conversation...',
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
								'Complete the sentences with the simple past tense of the verbs in brackets.',
							
						},
					],
				},
				secondPage: null,
			},
			'page-6': {
				firstPage: {
					exercises: [
						{ element: 'exercise-4', title: 'Reading comprehension' },
						{ element: 'exercise-5', title: 'Reading comprehension' },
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
						{ element: 'exercise-1', title: 'Speak up!' },
						{
							element: 'exercise-2',
							title: 'Word search',
						},
					],
				},
			},
			'page-2': {
				firstPage: null,
				secondPage: {
					exercises: [
						{ element: 'exercise-4.1', title: 'True or false' },
					],
				},
			},
			'page-3': {
				firstPage: {
					exercises: [
						{
							element: 'exercise-4.2',
							title: 'Use the vocabulary words to complete the sentences.',
						},
						{
							element: 'exercise-5',
							title: 'Listening Activity: Weather and Seasons Tour',
						},
					],
				},
				secondPage: {
					exercises: [{ element: 'exercise-6', title: 'Speak up!' }],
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
						{ element: 'exercise-1', title: 'Conversation' },
						{ element: 'exercise-2', title: 'Fill in the blanks activity' },
					],
				},
				secondPage: {
					// eslint-disable-next-line no-sparse-arrays
					exercises: [{ element: 'exercise-3', title: 'Speak up!' }, ,],
				},
			},
			'page-3': {
				firstPage: {
					exercises: [{ element: 'exercise-4', title: 'Grammar focus' }],
				},
				secondPage: {
					exercises: [
						{ element: 'exercise-5', title: 'Listening' },
						{
							element: 'exercise-6',
							title: 'Match the descriptions with the correct picture',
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
						{ element: 'exercise-1', title: 'Practice exercises' },
					],
				},
			},
			'page-3': {
				firstPage: {
					exercises: [
						{ element: 'exercise-4.1', title: 'Reading' },
						{ element: 'exercise-4.2', title: 'Reading' },
					],
				},
				secondPage: {
					exercises: [{ element: 'exercise-4.3', title: 'Reading' }],
				},
			},
			'page-4': {
				firstPage: {
					exercises: [
						{ element: 'exercise-5', title: 'Practice exercises' },
						{ element: 'exercise-6', title: 'Grammar focus' },
					],
				},
				secondPage: null,
			},
			'page-5': {
				firstPage: {
					exercises: [{ element: 'exercise-7', title: 'Listening' }],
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
					exercises: [{ element: 'exercise-2', title: 'Reading' }],
				},
			},
			'page-3': {
				firstPage: null,
				secondPage: null,
			},

			'page-4': {
				firstPage: null,
				secondPage: {
					exercises: [{ element: 'exercise-5.1', title: 'Word Power' }],
				},
			},

			'page-5': {
				firstPage: {
					exercises: [{ element: 'exercise-5.2', title: 'Word Power' }],
				},
				secondPage: {
					exercises: [{ element: 'exercise-5.3', title: 'Word Power' }],
				},
			},
			'page-6': {
				firstPage: {
					exercises: [{ element: 'exercise-5.4', title: ' Word Power' }],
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
