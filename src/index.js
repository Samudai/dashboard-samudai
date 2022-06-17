import React from 'react';
import { createRoot } from 'react-dom/client';
import '@styles/style.scss';
import App from './App';
import deviceApple from './scripts/deviceApple';
import supportWebp from './scripts/supportWebp';

deviceApple();
supportWebp();

const app = createRoot(document.getElementById("app"));

app.render(<App/>);
