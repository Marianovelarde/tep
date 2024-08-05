import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import { router } from './Routes/index'
import { RouterProvider } from 'react-router-dom'
import { ThemeProvider } from '@emotion/react'
import theme from '../theme'
import PaginasEjemplo from './Components/Libros/Paginas_ejemplo'

ReactDOM.createRoot(document.getElementById('root')).render(
	<React.StrictMode>
		<ThemeProvider theme={theme}>
			{/* <RouterProvider router={router} />	 */}
			<PaginasEjemplo/>
		</ThemeProvider>
	</React.StrictMode>,
)
