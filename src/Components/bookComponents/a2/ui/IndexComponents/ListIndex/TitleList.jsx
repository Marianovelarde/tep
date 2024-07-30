import './ListIndex.css'

export default function TitleList({ children }) {
	return (
		<li className='title-list-index'>
			<strong>{children}</strong>
		</li>
	)
}
