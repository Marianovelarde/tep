import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import { router } from './Routes/index'
import { RouterProvider } from 'react-router-dom'
import { ThemeProvider } from '@emotion/react'
import theme from '../theme'
import EmailFormA2 from './Components/bookComponents/a2/ui/EmailFormA2/EmailFormA2'
import ParagraphA2 from './Components/bookComponents/a2/ui/ParagraphA2/ParagraphA2'

ReactDOM.createRoot(document.getElementById('root')).render(
	<React.StrictMode>
		<ThemeProvider theme={theme}>
			{/* <RouterProvider router={router} /> */}

			<div
				style={{
					backgroundColor: 'lightgray',
					display: 'flex',
					justifyContent: 'center',
					margin: 0,
					padding: '1rem',
				}}
			>
				<EmailFormA2 titleWindow='New Email' from='Cecilia' to='Eloisa' subject='My day!'>
					<ParagraphA2>Hi Eloisa</ParagraphA2>
					
					<ParagraphA2>I hope you are ok. I want to tell you about my day. It was
					nice. </ParagraphA2>
					
					<ParagraphA2>I woke up and had some fruit salad, toast and a big cup of
					coffee for breakfast. After I put on my jacket I left home. It was a
					quiet day at the office today. After work, I walked around the park.
					It’s spring in here, so it was beautiful and seeing all those colorful
					flowers made me really happy. </ParagraphA2>
					
					<ParagraphA2>I read a book in the afternoon. You know
					I love romance. For dinner, I cooked some noodles soup. 
					How about you?</ParagraphA2>
					
					<ParagraphA2>How was your day? I would love to hear from you. </ParagraphA2>
					
					<ParagraphA2>Best </ParagraphA2>
					<ParagraphA2>Cecilia</ParagraphA2>
					
				</EmailFormA2>
			</div>
		</ThemeProvider>
	</React.StrictMode>,
)
