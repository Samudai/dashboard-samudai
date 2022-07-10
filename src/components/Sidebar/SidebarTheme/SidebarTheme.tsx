import React from 'react';
import { useTypedDispatch, useTypedSelector } from '@hooks/useStore';
import cn from 'classnames';
import Moon from '@ui/SVG/Moon';
import Sun from '@ui/SVG/Sun';
import themes from '@/Themes';
import { changeTheme, selectApp } from '@/store/features/app/appSlice';
import './SidebarTheme.scss';


const SidebarTheme = () => {
  const { theme: themeActive } = useTypedSelector(selectApp);
  const dispatch = useTypedDispatch();

  const onChange = (theme: themes) => {
    dispatch(changeTheme(theme));
  };

  return (
    <div className={cn('sidebar-theme', themeActive)}>
      <div className="sidebar-theme__inner">
        <span className='sidebar-theme__thumb'></span>
        <button
          className={cn('sidebar-theme__btn sidebar-theme__btn_dark', { active: themeActive === themes.DARK })}
          onClick={onChange.bind(null, themes.DARK)}
        >
          <Moon />
          <span>Dark</span>
        </button>
        <button
          className={cn('sidebar-theme__btn sidebar-theme__btn_light', { active: themeActive === themes.LIGHT })}
          onClick={onChange.bind(null, themes.LIGHT)}
        >
          <Sun />
          <span>Light</span>
        </button>
      </div>
    </div>
  );
};

export default SidebarTheme;
