import '@fontsource-variable/hanken-grotesk/index.css';
import '@fontsource-variable/oxanium/index.css';
import './styles.css';
import './site.css';
import './characters/inventory.css';
import './profile/profile.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App.js';
import { locale } from './language.js';

document.documentElement.lang = locale;
const root = document.getElementById('root');
if (!root) throw new Error('index.html has no #root element.');
createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
