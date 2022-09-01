import React from 'react';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import clsx from 'clsx';
import Moon from 'ui/SVG/Moon';
import Sun from 'ui/SVG/Sun';
import themes from 'root/data/Themes';
import { changeTheme, selectApp } from 'store/features/app/slice';
import '../styles/SidebarTheme.scss';


const SidebarTheme = () => {
  const { theme: themeActive } = useTypedSelector(selectApp);
  const dispatch = useTypedDispatch();

  const onChange = (theme: themes) => {
    dispatch(changeTheme(theme));
  };

  return (
    <div className={clsx('sidebar-theme', themeActive)}>
      <div className="sidebar-theme__inner">
        <span className='sidebar-theme__thumb'></span>
        <button
          className={clsx('sidebar-theme__btn sidebar-theme__btn_dark', { active: themeActive === themes.DARK })}
          onClick={onChange.bind(null, themes.DARK)}
        >
          <Moon />
          <span>Dark</span>
        </button>
        <button
          className={clsx('sidebar-theme__btn sidebar-theme__btn_light', { active: themeActive === themes.LIGHT })}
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
