import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter as Router } from 'react-router-dom';
import 'swiper/css';
import '@styles/style.scss';
import './scripts/scriptsRegister';
import App from './App';
import store from './store/store';
import deviceApple from './scripts/deviceApple';
import supportWebp from './scripts/supportWebp';

deviceApple();
supportWebp();

const rootElement = document.getElementById('app');

if(!rootElement) {
  throw Error("Not found root element");
}

const root = ReactDOM.createRoot(rootElement);

root.render(
  <React.StrictMode>
    <Provider store={store}>
      <Router>
        <App />
      </Router>
    </Provider>
  </React.StrictMode>,
);
