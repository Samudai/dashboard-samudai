import React, { useState } from 'react';
import cn from 'classnames';
import UserExtraDetails from './UserExtraDetails';
import UserExtraAbout from './UserExtraAbout';
import UserExtraGroups from './UserExtraGroups';
import { tabs, isSameTab } from './tabs';
import './UserExtra.scss';

const UserExtra = ({ user }) => {
  const [currentTab, setCurrentTab] = useState(tabs[0]);
  console.log(user);
  return (
    <div className="user-extra">
      <div className="user-extra__box">
        <div className="user-extra__tabs">
          {tabs.map((tab) => (
            <button
              key={tab.name}
              className={cn('user-extra__tab-btn', { active: currentTab.id === tab.id })}
              onClick={() => setCurrentTab(tab)}
            >
              {tab.name}
            </button>
          ))}
        </div>
        <div className="user-extra__content">
          {isSameTab(currentTab, tabs[0]) && <UserExtraDetails {...user} />}
          {isSameTab(currentTab, tabs[1]) && <UserExtraAbout {...user} />}
          {isSameTab(currentTab, tabs[2]) && <UserExtraGroups {...user} />}
        </div>
      </div>
    </div>
  );
};

export default UserExtra;
