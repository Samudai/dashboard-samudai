import React, { useState } from 'react';
import clsx from 'clsx';
import { useTypedSelector } from '@hooks/useStore';
import { selectUserData } from '@store/features/user/userSlice';
import UserExtraDetails from './UserExtraDetails';
import UserExtraAbout from './UserExtraAbout';
import UserExtraGroups from './UserExtraGroups';
import { tabs, isSameTab } from './tabs';
import './UserExtra.scss';

const UserExtra: React.FC = () => {
  const user = useTypedSelector(selectUserData);
  const [currentTab, setCurrentTab] = useState(tabs[0]);

  if (!user) return null;

  return (
    <div className="user-extra">
      <div className="user-extra__box">
        <div className="user-extra__tabs">
          {tabs.map((tab) => (
            <button
              key={tab.name}
              className={clsx('user-extra__tab-btn', { active: currentTab.id === tab.id })}
              onClick={() => setCurrentTab(tab)}
            >
              {tab.name}
            </button>
          ))}
        </div>
        <div className="user-extra__content">
          {isSameTab(currentTab, tabs[0]) && <UserExtraDetails {...user} />}
          {isSameTab(currentTab, tabs[1]) && <UserExtraAbout />}
          {isSameTab(currentTab, tabs[2]) && <UserExtraGroups />}
        </div>
      </div>
    </div>
  );
};

export default UserExtra;
