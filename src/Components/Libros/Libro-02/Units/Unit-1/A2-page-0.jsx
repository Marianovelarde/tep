import { useParams } from 'react-router-dom'

export default function A2Page0() {
	const { unit, page } = useParams()
	return (
		<div>
			<h1>
				{unit}-{page}
			</h1>
		</div>
	)
}
