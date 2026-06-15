import {strictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App';

createRoot(document.getElementById('root')).render(
  <strictMode>
    <App />
  </strictMode>
);

import 'bootstrap/dist/css/bootstrap.min.css';