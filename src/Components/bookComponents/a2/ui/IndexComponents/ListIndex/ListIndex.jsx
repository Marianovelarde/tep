import ItemList from './ItemList'

export default function ListIndex({ items }) {
	return (
		<>
			{items.map((item, index) => (
				<ItemList strongText={item.strong} key={index}>
					{item.text}
				</ItemList>
			))}
		</>
	)
}
