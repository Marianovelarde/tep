import './ListIndex.css'

export default function ItemList({ strongText, children }) {
	return (
		<li className='item-list-index'>
			<strong>{strongText}</strong>
			{children}
		</li>
	)
}
