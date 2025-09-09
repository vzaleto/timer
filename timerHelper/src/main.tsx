import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import {Provider} from 'react-redux';
import {store} from './store/store.ts';
import {initializeIcons} from '@fluentui/font-icons-mdl2';
import {ThemeProvider} from "@fluentui/react";

initializeIcons();


createRoot(document.getElementById('root')!).render(
    <Provider store={store}>
        <ThemeProvider>
            <App/>
        </ThemeProvider>
    </Provider>,
)
