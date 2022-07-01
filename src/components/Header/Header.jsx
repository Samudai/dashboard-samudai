import React from 'react';
import { useSelector } from 'react-redux';
import { getUserState } from '@/store/selectors';
import Settings from '@ui/SVG/Settings';
import Notification from '@ui/SVG/Notification';
import './Header.scss';

const Header = ({}) => {
  const { data, isAuth } = useSelector(getUserState);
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
              {isAuth && <img src={data.img} alt="avatar" />}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
