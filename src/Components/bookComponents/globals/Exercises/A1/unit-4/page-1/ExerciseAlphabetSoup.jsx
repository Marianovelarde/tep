import SoupButton from '@/Components/bookComponents/globals/AlphabetSoup/SoupButton'
import SoupContainer from '@/Components/bookComponents/globals/AlphabetSoup/SoupContainer'
import SoupRowContainer from '@/Components/bookComponents/globals/AlphabetSoup/SoupRowContainer'
import { useState } from 'react'

export default function ExerciseAlphabetSoup() {
	const [answers, setAnswers] = useState({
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
		if (!answers[key]) {
			setAnswers({ ...answers, [key]: !answers[key] })
		}
	}

	return (
		<SoupContainer>
			{/* FILA 1 */}
			<SoupRowContainer>
				<SoupButton
					letter='P'
					active={answers['play']}
					fx={() => changeAnswer('play')}
				/>
				<SoupButton
					letter='L'
					active={answers['play']}
					fx={() => changeAnswer('play')}
				/>
				<SoupButton
					letter='A'
					active={answers['play']}
					fx={() => changeAnswer('play')}
				/>
				<SoupButton
					letter='Y'
					active={answers['play']}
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
					active={answers['draw']}
					fx={() => changeAnswer('draw')}
				/>
				<SoupButton letter='W' />
				<SoupButton
					letter='W'
					active={answers['write']}
					fx={() => changeAnswer('write')}
				/>
				<SoupButton
					letter='R'
					active={answers['write']}
					fx={() => changeAnswer('write')}
				/>
				<SoupButton
					letter='I'
					active={answers['write']}
					fx={() => changeAnswer('write')}
				/>
				<SoupButton
					letter='T'
					active={answers['write']}
					fx={() => changeAnswer('write')}
				/>
				<SoupButton
					letter='E'
					active={answers['write']}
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
					active={answers['draw']}
					fx={() => changeAnswer('draw')}
				/>
				<SoupButton letter='L' />
				<SoupButton letter='J' />
				<SoupButton letter='B' />
				<SoupButton letter='F' />
				<SoupButton
					letter='C'
					active={answers['climb']}
					fx={() => changeAnswer('climb')}
				/>
				<SoupButton
					letter='L'
					active={answers['climb']}
					fx={() => changeAnswer('climb')}
				/>
				<SoupButton
					letter='I'
					active={answers['climb']}
					fx={() => changeAnswer('climb')}
				/>
				<SoupButton
					letter='M'
					active={answers['climb']}
					fx={() => changeAnswer('climb')}
				/>
				<SoupButton
					letter='B'
					active={answers['climb']}
					fx={() => changeAnswer('climb')}
				/>
			</SoupRowContainer>

			{/* FILA 4 */}
			<SoupRowContainer>
				<SoupButton
					letter='A'
					active={answers['draw']}
					fx={() => changeAnswer('draw')}
				/>
				<SoupButton letter='D' />
				<SoupButton
					letter='R'
					active={answers['read']}
					fx={() => changeAnswer('read')}
				/>
				<SoupButton
					letter='E'
					active={answers['read']}
					fx={() => changeAnswer('read')}
				/>
				<SoupButton
					letter='A'
					active={answers['read']}
					fx={() => changeAnswer('read')}
				/>
				<SoupButton
					letter='D'
					active={answers['read']}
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
					active={answers['draw']}
					fx={() => changeAnswer('draw')}
				/>
				<SoupButton letter='X' />
				<SoupButton
					letter='S'
					active={answers['sing']}
					fx={() => changeAnswer('sing')}
				/>
				<SoupButton
					letter='I'
					active={answers['sing']}
					fx={() => changeAnswer('sing')}
				/>
				<SoupButton
					letter='N'
					active={answers['sing']}
					fx={() => changeAnswer('sing')}
				/>
				<SoupButton
					letter='G'
					active={answers['sing']}
					fx={() => changeAnswer('sing')}
				/>
				<SoupButton
					letter='D'
					active={answers['dance']}
					fx={() => changeAnswer('dance')}
				/>
				<SoupButton
					letter='R'
					active={answers['run']}
					fx={() => changeAnswer('run')}
				/>
				<SoupButton
					letter='U'
					active={answers['run']}
					fx={() => changeAnswer('run')}
				/>
				<SoupButton
					letter='N'
					active={answers['run']}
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
					active={answers['dance']}
					fx={() => changeAnswer('dance')}
				/>
				<SoupButton letter='W' />
				<SoupButton
					letter='J'
					active={answers['jump']}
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
					active={answers['cook']}
					fx={() => changeAnswer('cook')}
				/>
				<SoupButton letter='E' />
				<SoupButton letter='X' />
				<SoupButton
					letter='N'
					active={answers['dance']}
					fx={() => changeAnswer('dance')}
				/>
				<SoupButton letter='V' />
				<SoupButton
					letter='U'
					active={answers['jump']}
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
					active={answers['cook']}
					fx={() => changeAnswer('cook')}
				/>
				<SoupButton letter='W' />
				<SoupButton letter='P' />
				<SoupButton
					letter='C'
					active={answers['dance']}
					fx={() => changeAnswer('dance')}
				/>
				<SoupButton letter='H' />
				<SoupButton
					letter='M'
					active={answers['jump']}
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
					active={answers['cook']}
					fx={() => changeAnswer('cook')}
				/>
				<SoupButton letter='S' />
				<SoupButton letter='H' />
				<SoupButton
					letter='E'
					active={answers['dance']}
					fx={() => changeAnswer('dance')}
				/>
				<SoupButton letter='U' />
				<SoupButton
					letter='P'
					active={answers['jump']}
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
					active={answers['cook']}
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
