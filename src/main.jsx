import React from 'react';
import ReactDOM from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import App from '@/App';
import '@/index.css';

// Apply persisted theme before render to avoid flash. Default to dark.
const storedTheme = localStorage.getItem('theme');
if (storedTheme === 'light') {
	document.documentElement.classList.remove('dark');
} else {
	document.documentElement.classList.add('dark');
}

ReactDOM.createRoot(document.getElementById('root')).render(
	<HelmetProvider>
		<App />
	</HelmetProvider>
);

