import { useEffect } from 'react'
import { toast } from 'react-hot-toast'


export default function PreventClickAndScreenshot({ children }) {
	// const alertMsg = 'Esta deshabilitada la copia de contenido en esta página';

	const alertMsg = () => toast.error('Esta deshabilitada la copia de contenido en esta página', {
        position: 'bottom-center',

        style: {
            background: '#555555',
            color: '#ffffff',
            fontWeight: 600,
            letterSpacing: '.5px',
            
        },
    });

	useEffect(() => {
		const handleContextMenu = (event) => {
			event.preventDefault()
			alertMsg()
		}

		const handleKeyDown = (event) => {
			const { ctrlKey, key, shiftKey } = event
			if (
				(ctrlKey && (key === 'p' || key === 'c')) ||
				key === 'PrintScreen' ||
				(ctrlKey && shiftKey && key === 's')
			) {
				event.preventDefault()
                alertMsg()
			}
		}

		document.addEventListener('contextmenu', handleContextMenu)
		document.addEventListener('keydown', handleKeyDown)

		return () => {
			document.removeEventListener('contextmenu', handleContextMenu)
			document.removeEventListener('keydown', handleKeyDown)
		}
	}, [])

	return <>{children}</>
}
