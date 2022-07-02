import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import cn from 'classnames';
import Moon from '@ui/SVG/Moon';
import Sun from '@ui/SVG/Sun';
import themes from '@/themes';
import { changeTheme } from '@/store/features/app/appSlice';
import './SidebarTheme.scss';

const SidebarTheme = ({ mini }) => {
  const { theme: themeActive } = useSelector(state => state.app);
  const dispatch = useDispatch();

  const onChange = (theme) => {
    dispatch(changeTheme(theme));
  };

  return (
    <div className={cn('sidebar-theme', themeActive, { mini })}>
      <div className="sidebar-theme__inner">
        <span className='sidebar-theme__thumb'></span>
        <button
          className={cn('sidebar-theme__btn sidebar-theme__btn_dark', { active: themeActive === themes.dark })}
          onClick={onChange.bind(null, themes.dark)}
        >
          <Moon />
          <span>Dark</span>
        </button>
        <button
          className={cn('sidebar-theme__btn sidebar-theme__btn_light', { active: themeActive === themes.light })}
          onClick={onChange.bind(null, themes.light)}
        >
          <Sun />
          <span>Light</span>
        </button>
      </div>
    </div>
  );
};

export default SidebarTheme;
