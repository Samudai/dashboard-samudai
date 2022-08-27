import { useState } from 'react';
import clsx from 'clsx';
import ContributorLayout from 'root/layouts/ContributorLayout/ContributorLayout';
import usePopup from 'hooks/usePopup';
import ClansSection from 'components/@pages/profile/Clans/Clans';
import ClanSetup from 'components/@pages/profile/Clans/popups/ClanSetup';
import ProfileSection from 'components/@pages/profile/Profile/Profile';
import ProjectsSection from 'components/@pages/profile/Projects/Projects';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import Header from 'components/Header/Header';
import Button from 'ui/Button/Button';
import PenIcon from 'ui/SVG/PenIcon';
import PlusIcon from 'ui/SVG/PlusIcon';
import TabNavigation from 'ui/TabNavigation/TabNavigation';
import styles from './Profile.module.scss';

const Tabs = {
  Profile: 'Profile',
  Projects: 'Projects',
  Clans: 'Clans',
};

const Profile = () => {
  const { activePopup: clanPopup, handlePopupToggle: handleClanToggle } = usePopup();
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
                {tab}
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
            <Button color="green" onClick={handleClanToggle}>
              <PlusIcon />
              <span>Create Clan</span>
            </Button>
          )}
        </header>
        {tabActive === Tabs.Profile && <ProfileSection />}
        {tabActive === Tabs.Projects && <ProjectsSection />}
        {tabActive === Tabs.Clans && <ClansSection />}
      </div>
      <PopupBox active={clanPopup} onClose={handleClanToggle}>
        <ClanSetup onClose={handleClanToggle} />
      </PopupBox>
    </ContributorLayout>
  );
};

export default Profile;
