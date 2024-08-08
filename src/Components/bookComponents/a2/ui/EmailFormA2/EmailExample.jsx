import ParagraphA2 from '../ParagraphA2/ParagraphA2'
import EmailFormA2 from './EmailFormA2'

/* export default  */
function EmailCecilia() {
	return (
		<EmailFormA2
			titleWindow='New Email'
			from='Cecilia'
			to='Eloisa'
			subject='My day!'
		>
			<ParagraphA2>Hi Eloisa</ParagraphA2>

			<ParagraphA2>
				I hope you are ok. I want to tell you about my day. It was nice.{' '}
			</ParagraphA2>

			<ParagraphA2>
				I woke up and had some fruit salad, toast and a big cup of coffee for
				breakfast. After I put on my jacket I left home. It was a quiet day at
				the office today. After work, I walked around the park. It’s spring in
				here, so it was beautiful and seeing all those colorful flowers made me
				really happy.{' '}
			</ParagraphA2>

			<ParagraphA2>
				I read a book in the afternoon. You know I love romance. For dinner, I
				cooked some noodles soup. How about you?
			</ParagraphA2>

			<ParagraphA2>
				How was your day? I would love to hear from you.{' '}
			</ParagraphA2>

			<ParagraphA2>Best </ParagraphA2>
			<ParagraphA2>Cecilia</ParagraphA2>
		</EmailFormA2>
	)
}
