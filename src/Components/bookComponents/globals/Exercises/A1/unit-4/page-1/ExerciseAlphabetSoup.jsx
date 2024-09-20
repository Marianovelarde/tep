import SoupButton from '@/Components/bookComponents/globals/AlphabetSoup/SoupButton'
import SoupContainer from '@/Components/bookComponents/globals/AlphabetSoup/SoupContainer'
import SoupRowContainer from '@/Components/bookComponents/globals/AlphabetSoup/SoupRowContainer'
import { useEffect, useState } from 'react'

export default function ExerciseAlphabetSoup({setAnswers}) {
	const [answersSoup, setAnswersSoup] = useState({
		run: false,
		jump: false,
		play: false,
		read: false,
		write: false,
		climb: false,
		sing: false,
		dance: false,
		draw: false,
		cook: false,
	})

	// change only if the answer is not already selected
	const changeAnswer = (key) => {
		if (!answersSoup[key]) {
			setAnswersSoup({ ...answersSoup, [key]: !answersSoup[key] })
		}
	}

	useEffect(() => {	

		setAnswers({ 
			1: answersSoup['run'],
			2: answersSoup['jump'],
			3: answersSoup['play'],
			4: answersSoup['read'],
			5: answersSoup['write'],
			6: answersSoup['climb'],
			7: answersSoup['sing'],
			8: answersSoup['dance'],
			9: answersSoup['draw'],
			10: answersSoup['cook'],
		})
		console.log("answers Soup = ", answersSoup);
	}, [answersSoup])

	return (
		<SoupContainer>
			{/* FILA 1 */}
			<SoupRowContainer>
				<SoupButton
					letter='P'
					active={answersSoup['play']}
					fx={() => changeAnswer('play')}
				/>
				<SoupButton
					letter='L'
					active={answersSoup['play']}
					fx={() => changeAnswer('play')}
				/>
				<SoupButton
					letter='A'
					active={answersSoup['play']}
					fx={() => changeAnswer('play')}
				/>
				<SoupButton
					letter='Y'
					active={answersSoup['play']}
					fx={() => changeAnswer('play')}
				/>
				<SoupButton letter='E' />
				<SoupButton letter='D' />
				<SoupButton letter='X' />
				<SoupButton letter='U' />
				<SoupButton letter='Y' />
				<SoupButton letter='E' />
			</SoupRowContainer>

			{/* FILA 2 */}
			<SoupRowContainer>
				<SoupButton
					letter='D'
					active={answersSoup['draw']}
					fx={() => changeAnswer('draw')}
				/>
				<SoupButton letter='W' />
				<SoupButton
					letter='W'
					active={answersSoup['write']}
					fx={() => changeAnswer('write')}
				/>
				<SoupButton
					letter='R'
					active={answersSoup['write']}
					fx={() => changeAnswer('write')}
				/>
				<SoupButton
					letter='I'
					active={answersSoup['write']}
					fx={() => changeAnswer('write')}
				/>
				<SoupButton
					letter='T'
					active={answersSoup['write']}
					fx={() => changeAnswer('write')}
				/>
				<SoupButton
					letter='E'
					active={answersSoup['write']}
					fx={() => changeAnswer('write')}
				/>
				<SoupButton letter='Q' />
				<SoupButton letter='T' />
				<SoupButton letter='I' />
			</SoupRowContainer>
			{/* FILA 3 */}
			<SoupRowContainer>
				<SoupButton
					letter='R'
					active={answersSoup['draw']}
					fx={() => changeAnswer('draw')}
				/>
				<SoupButton letter='L' />
				<SoupButton letter='J' />
				<SoupButton letter='B' />
				<SoupButton letter='F' />
				<SoupButton
					letter='C'
					active={answersSoup['climb']}
					fx={() => changeAnswer('climb')}
				/>
				<SoupButton
					letter='L'
					active={answersSoup['climb']}
					fx={() => changeAnswer('climb')}
				/>
				<SoupButton
					letter='I'
					active={answersSoup['climb']}
					fx={() => changeAnswer('climb')}
				/>
				<SoupButton
					letter='M'
					active={answersSoup['climb']}
					fx={() => changeAnswer('climb')}
				/>
				<SoupButton
					letter='B'
					active={answersSoup['climb']}
					fx={() => changeAnswer('climb')}
				/>
			</SoupRowContainer>

			{/* FILA 4 */}
			<SoupRowContainer>
				<SoupButton
					letter='A'
					active={answersSoup['draw']}
					fx={() => changeAnswer('draw')}
				/>
				<SoupButton letter='D' />
				<SoupButton
					letter='R'
					active={answersSoup['read']}
					fx={() => changeAnswer('read')}
				/>
				<SoupButton
					letter='E'
					active={answersSoup['read']}
					fx={() => changeAnswer('read')}
				/>
				<SoupButton
					letter='A'
					active={answersSoup['read']}
					fx={() => changeAnswer('read')}
				/>
				<SoupButton
					letter='D'
					active={answersSoup['read']}
					fx={() => changeAnswer('read')}
				/>
				<SoupButton letter='J' />
				<SoupButton letter='O' />
				<SoupButton letter='Z' />
				<SoupButton letter='E' />
			</SoupRowContainer>

			{/* FILA 5 */}
			<SoupRowContainer>
				<SoupButton
					letter='W'
					active={answersSoup['draw']}
					fx={() => changeAnswer('draw')}
				/>
				<SoupButton letter='X' />
				<SoupButton
					letter='S'
					active={answersSoup['sing']}
					fx={() => changeAnswer('sing')}
				/>
				<SoupButton
					letter='I'
					active={answersSoup['sing']}
					fx={() => changeAnswer('sing')}
				/>
				<SoupButton
					letter='N'
					active={answersSoup['sing']}
					fx={() => changeAnswer('sing')}
				/>
				<SoupButton
					letter='G'
					active={answersSoup['sing']}
					fx={() => changeAnswer('sing')}
				/>
				<SoupButton
					letter='D'
					active={answersSoup['dance']}
					fx={() => changeAnswer('dance')}
				/>
				<SoupButton
					letter='R'
					active={answersSoup['run']}
					fx={() => changeAnswer('run')}
				/>
				<SoupButton
					letter='U'
					active={answersSoup['run']}
					fx={() => changeAnswer('run')}
				/>
				<SoupButton
					letter='N'
					active={answersSoup['run']}
					fx={() => changeAnswer('run')}
				/>
			</SoupRowContainer>

			{/* FILA 6 */}
			<SoupRowContainer>
				<SoupButton letter='M' />
				<SoupButton letter='V' />
				<SoupButton letter='F' />
				<SoupButton letter='J' />
				<SoupButton letter='Y' />
				<SoupButton letter='U' />
				<SoupButton
					letter='A'
					active={answersSoup['dance']}
					fx={() => changeAnswer('dance')}
				/>
				<SoupButton letter='W' />
				<SoupButton
					letter='J'
					active={answersSoup['jump']}
					fx={() => changeAnswer('jump')}
				/>
				<SoupButton letter='C' />
			</SoupRowContainer>

			{/* FILA 7 */}
			<SoupRowContainer>
				<SoupButton letter='M' />
				<SoupButton letter='G' />
				<SoupButton letter='H' />
				<SoupButton
					letter='C'
					active={answersSoup['cook']}
					fx={() => changeAnswer('cook')}
				/>
				<SoupButton letter='E' />
				<SoupButton letter='X' />
				<SoupButton
					letter='N'
					active={answersSoup['dance']}
					fx={() => changeAnswer('dance')}
				/>
				<SoupButton letter='V' />
				<SoupButton
					letter='U'
					active={answersSoup['jump']}
					fx={() => changeAnswer('jump')}
				/>
				<SoupButton letter='C' />
			</SoupRowContainer>

			{/* FILA 8 */}
			<SoupRowContainer>
				<SoupButton letter='E' />
				<SoupButton letter='X' />
				<SoupButton letter='P' />
				<SoupButton
					letter='O'
					active={answersSoup['cook']}
					fx={() => changeAnswer('cook')}
				/>
				<SoupButton letter='W' />
				<SoupButton letter='P' />
				<SoupButton
					letter='C'
					active={answersSoup['dance']}
					fx={() => changeAnswer('dance')}
				/>
				<SoupButton letter='H' />
				<SoupButton
					letter='M'
					active={answersSoup['jump']}
					fx={() => changeAnswer('jump')}
				/>
				<SoupButton letter='U' />
			</SoupRowContainer>

			{/* FILA 9 */}
			<SoupRowContainer>
				<SoupButton letter='B' />
				<SoupButton letter='J' />
				<SoupButton letter='V' />
				<SoupButton
					letter='O'
					active={answersSoup['cook']}
					fx={() => changeAnswer('cook')}
				/>
				<SoupButton letter='S' />
				<SoupButton letter='H' />
				<SoupButton
					letter='E'
					active={answersSoup['dance']}
					fx={() => changeAnswer('dance')}
				/>
				<SoupButton letter='U' />
				<SoupButton
					letter='P'
					active={answersSoup['jump']}
					fx={() => changeAnswer('jump')}
				/>
				<SoupButton letter='Y' />
			</SoupRowContainer>

			{/* FILA 10 */}
			<SoupRowContainer>
				<SoupButton letter='X' />
				<SoupButton letter='E' />
				<SoupButton letter='H' />
				<SoupButton
					letter='K'
					active={answersSoup['cook']}
					fx={() => changeAnswer('cook')}
				/>
				<SoupButton letter='W' />
				<SoupButton letter='L' />
				<SoupButton letter='A' />
				<SoupButton letter='P' />
				<SoupButton letter='J' />
				<SoupButton letter='M' />
			</SoupRowContainer>
		</SoupContainer>
	)
}
