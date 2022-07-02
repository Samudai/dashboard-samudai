import React from 'react';
import cn from 'classnames';
import './SidebarNewProject.scss';

const SidebarNewProject = ({ mini, ...props }) => {
  return (
    <button {...props} className={cn('sidebar-newproject', { mini })}>
      <div className="sidebar-newproject__wrap">
        <div className="sidebar-newproject__plus">
          <svg viewBox="0 0 15 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M7.5 1.57143V14.4286"
              stroke="#1E1E2C"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M1.07141 8H13.9286"
              stroke="#1E1E2C"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <p className="sidebar-newproject__text">
          Add <span>new</span> project
        </p>
      </div>
    </button>
  );
};

export default SidebarNewProject;
