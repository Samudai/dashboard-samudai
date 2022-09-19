import React, { memo, useState } from 'react';
import clsx from 'clsx';
import { selectUserData } from 'store/features/user/slice';
import { getMemberByIdResponse } from 'store/services/userProfile/model';
import { useTypedSelector } from 'hooks/useStore';
import UserExtraConnections from './UserExtraConnections';
import UserExtraDetails from './UserExtraDetails';
import UserExtraGroups from './UserExtraGroups';
import '../styles/UserExtra.scss';

interface IProps {
  userData: getMemberByIdResponse;
}

const Tabs = {
  Connections: 'Connections',
  Clans: 'Clans',
  Details: 'Additional details',
};

const UserExtra: React.FC<IProps> = memo(({ userData }) => {
  const user = useTypedSelector(selectUserData);
  const [currentTab, setCurrentTab] = useState<string>(Tabs.Connections);

  if (!user) return null;

  return (
    <div className="user-extra">
      <div className="user-extra__box">
        <div className="user-extra__tabs">
          {Object.values(Tabs).map((tab) => (
            <button
              key={tab}
              onClick={() => setCurrentTab(tab)}
              className={clsx('user-extra__tab-btn', currentTab === tab && 'active')}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="user-extra__content">
          {currentTab === Tabs.Connections && <UserExtraConnections />}
          {currentTab === Tabs.Clans && <UserExtraGroups />}
          {currentTab === Tabs.Details && <UserExtraDetails {...user} />}
        </div>
      </div>
    </div>
  );
});

export default UserExtra;
