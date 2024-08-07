import ModalHandler from '../ModalHandler/ModalHandler'
import './PageContainer.css'

export default function PageContainer({ firstPage, secondPage }) {
	return (
		<div className='page-container'>
			<div className='image-and-exercise'>
				<img src={firstPage.urlImage} alt='' />
				{firstPage.exercises && (
					<div className='exercise-container'>
						<ModalHandler exercises={firstPage.exercises} />
					</div>
				)}
			</div>
			<div className='image-and-exercise'>
				<img src={secondPage.urlImage} alt='' />
				{secondPage.exercises && (
					<div className='exercise-container'>
						<ModalHandler exercises={secondPage.exercises} />
					</div>
				)}
			</div>
		</div>
	)
}
