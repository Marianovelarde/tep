import './SubtitleIndex.css'

export default function SubtitleIndex({ children }) {
	return (
		<div className='subtitle-index-container'>
			<h2 className='subtitle-index'>{children}</h2>
		</div>
	)
}
