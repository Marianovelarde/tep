import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import styles from './BookHeader.module.css'
import imagen from '/bookheader.png'

export default function BookHeader() {
	const { unit } = useParams()
	const [customUnit, setCustomUnit] = useState('')
	useEffect(() => {
		setCustomUnit(unit.split('-').join(''))
	}, [unit])

	return (
		<header className={styles.container}>
			<Link
				to={`/homeTeacher/${customUnit}`}
				className={styles.link}
				aria-label='go to unit view'
			>
				<img src={imagen} alt='' className={styles.image} />
			</Link>
		</header>
	)
}
