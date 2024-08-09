import './ListIndex.css'

export default function ObjectivesItem({ children }) {
	return (
		<li className='objectives-item'>
			<strong>Objectives: </strong>
			{children}
		</li>
	)
}
