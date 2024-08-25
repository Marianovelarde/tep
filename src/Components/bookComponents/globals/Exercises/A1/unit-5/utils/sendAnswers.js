export default async function sendAnswers(
	answers,
	book,
	unit,
	exerciseNumber,
	userId,
) {
	// const url = `https://..../book/${book}/${unit}/${exerciseNumber}`
	const url = 'https://dummyjson.com/quotes/1'
	try {
		const response = await fetch(url)
		if (!response.ok) throw new Error(response.status)
		const json = await response.json()
		// console.log(json)
		console.log('se enviaron las respuestas')
		return mock
	} catch (error) {
		console.log(error.message)
	}
}

const mock = { answers: [{ status: true }, { status: false }] }
