import { useState } from 'react';
import clsx from 'clsx';
import ContributorLayout from 'root/layouts/ContributorLayout/ContributorLayout';
import usePopup from 'hooks/usePopup';
import ClanSetup from 'components/@pages/profile/popups/ClanSetup';
import ProfileIndex from 'components/@pages/profile/subpages/Profile';
import ProfileClans from 'components/@pages/profile/subpages/Clans';
import ProfileProjects from 'components/@pages/profile/subpages/Projects';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import Header from 'components/Header/Header';
import Button from 'ui/@buttons/Button/Button';
import PenIcon from 'ui/SVG/PenIcon';
import PlusIcon from 'ui/SVG/PlusIcon';
import TabNavigation from 'ui/TabNavigation/TabNavigation';
import styles from './Profile.module.scss';

const Tabs = {
  Profile: 'profile',
  Projects: 'projects',
  Clans: 'clans',
};

const Profile = () => {
  const clanPopup = usePopup();
  const [tabActive, setTabActive] = useState<string>(Tabs.Profile);

  const isProfile = tabActive === Tabs.Profile;

  return (
    <ContributorLayout
      className={isProfile && styles.withSidebar}
      hideSidebar={!isProfile}
    >
      <Header hello />
      <div className={clsx('container', styles.container)}>
        <header className={styles.header}>
          <TabNavigation>
            {Object.values(Tabs).map((tab) => (
              <TabNavigation.Button
                key={tab}
                active={tabActive === tab}
                onClick={() => setTabActive(tab)}
              >
                {tab || 'profile'}
              </TabNavigation.Button>
            ))}
          </TabNavigation>
          {tabActive === Tabs.Profile && (
            <Button color="green">
              <PenIcon />
              <span>Edit Profile</span>
            </Button>
          )}
          {tabActive === Tabs.Projects && (
            <Button color="green">
              <PlusIcon />
              <span>New Project</span>
            </Button>
          )}
          {tabActive === Tabs.Clans && (
            <Button color="green" onClick={clanPopup.open}>
              <PlusIcon />
              <span>Create Clan</span>
            </Button>
          )}
        </header>
        {tabActive === Tabs.Profile && <ProfileIndex />}
        {tabActive === Tabs.Projects && <ProfileProjects />}
        {tabActive === Tabs.Clans && <ProfileClans />}
      </div>
      <PopupBox active={clanPopup.active} onClose={clanPopup.close}>
        <ClanSetup onClose={clanPopup.close} />
      </PopupBox>
    </ContributorLayout>
  );
};

export default Profile;
