import React, { useState } from 'react';
import cn from 'classnames';
import Moon from '@ui/SVG/Moon';
import Sun from '@ui/SVG/Sun';
import themes from '@/themes';
import './SidebarTheme.scss';

const SidebarTheme = (props) => {
  const [themeActive, setThemeActive] = useState(themes.dark);
  const transform = `translateX(${themeActive === themes.dark ? '0' : '100%'})`;

  const onChange = (theme) => {
    setThemeActive(theme);
  };

  return (
    <div className="sidebar-theme">
      <div className="sidebar-theme__inner">
        <span className="sidebar-theme__thumb" style={{ transform }}></span>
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
