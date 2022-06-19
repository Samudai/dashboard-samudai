import React from 'react';
import Settings from '@ui/SVG/Settings';
import Notification from '@ui/SVG/Notification';
import './Header.scss';

const Header = ({}) => {
  return (
    <header className="header">
      <div className="container header__container">
        <h2 className="header__hello">Welcome, Alex &#128075;</h2>
        <div className="header__bar">
          <div className="header__controls">
            <button className="header__controls-btn active">
              <div className="header__controls-btn-wrap">
                <Notification />
              </div>
            </button>
            <button className="header__controls-btn">
              <div className="header__controls-btn-wrap">
                <Settings />
              </div>
            </button>
          </div>
          <div className="header__user">
            <div className="header__user-image">
              <img src={require('../../mockup/header-avatar.png')} alt="avatar" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
