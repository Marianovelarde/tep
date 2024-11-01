import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import { router } from './Routes/index'
import { RouterProvider } from 'react-router-dom'
import { ThemeProvider } from '@emotion/react'
import theme from '../theme'
import { Provider } from 'react-redux'
import store from './Redux/store'
import { Toaster } from 'react-hot-toast'
import PreventClickAndScreenshot from './utils/PreventClickAndScreenshot'
import { PersistGate } from 'redux-persist/integration/react'
import persistStore from 'redux-persist/es/persistStore'

ReactDOM.createRoot(document.getElementById('root')).render(
	<React.StrictMode>
		<PreventClickAndScreenshot>
			<Provider store={store}>
        <PersistGate loading={null} persistor={persistStore(store)}>
          <ThemeProvider theme={theme}>
            <RouterProvider router={router} />
            <Toaster position='top-right' reverseOrder={false} />
          </ThemeProvider>
        </PersistGate>
			</Provider>
		</PreventClickAndScreenshot>
	</React.StrictMode>,
)
