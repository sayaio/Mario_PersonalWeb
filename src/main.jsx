import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

if (
  typeof window !== 'undefined' &&
  !Object.hasOwn(HTMLElement.prototype, 'popover')
) {
  import('@oddbird/popover-polyfill');
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
