import React from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter as Router } from 'react-router-dom';
import '@styles/style.scss';
import App from './App';
import store from './store/store';
import deviceApple from './scripts/deviceApple';
import supportWebp from './scripts/supportWebp';

deviceApple();
supportWebp();

const app = createRoot(document.getElementById('app'));

app.render(
  <Provider store={store}>
    <Router>
      <App />
    </Router>
  </Provider>,
);
