import { Suspense, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import clsx from 'clsx';
import ContributorLayout from 'root/layouts/ContributorLayout/ContributorLayout';
import { selectStreamId } from 'store/features/common/slice';
import { editProfileToggle, selectPopups } from 'store/features/popup/slice';
import { getMemberByIdResponse } from 'store/services/userProfile/model';
import { useGetMemberByIdMutation } from 'store/services/userProfile/userProfile';
import usePopup from 'hooks/usePopup';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import ClanSetup from 'components/@pages/profile/popups/ClanSetup';
import EditProfile from 'components/@pages/profile/popups/EditProfile';
import ProfileClans from 'components/@pages/profile/subpages/ClansNew';
import ProfileIndex from 'components/@pages/profile/subpages/Profile';
import ProfileProjects from 'components/@pages/profile/subpages/Projects';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import Header from 'components/Header/Header';
import Loader from 'components/Loader/Loader';
import { ProjectCreator } from 'components/project';
import Button from 'ui/@buttons/Button/Button';
import MedalIcon from 'ui/SVG/MedalIcon';
import PenIcon from 'ui/SVG/PenIcon';
import PlusIcon from 'ui/SVG/PlusIcon';
import TabNavigation from 'ui/TabNavigation/TabNavigation';
import { toast } from 'utils/toast';
import { getMemberId } from 'utils/utils';
import styles from 'styles/pages/profile.module.scss';

// import styles from './Profile.module.scss';

const Tabs: {
  [key: string]: string;
} = {
  Profile: 'profile',
  Projects: 'projects',
  // Clans: 'clans',
};
const Profile = () => {
  const { memberid } = useParams();
  const [fetchUserProfile, { data, isLoading }] = useGetMemberByIdMutation({
    fixedCacheKey : memberid
  });
  const { isEditProfile } = useTypedSelector(selectPopups);
  const [tabActive, setTabActive] = useState<string>(Tabs.Profile);
  const [userData, setUserData] = useState<getMemberByIdResponse>(
    {} as getMemberByIdResponse
  );
  const dispatch = useTypedDispatch();
  const clanPopup = usePopup();
  const sameMember = memberid === getMemberId();
  const streamId = useTypedSelector(selectStreamId);

  const AfterFetch = (res: any) => {
    console.log({ res });
    setUserData(res);
  }

  useEffect(() => {
    if (!sameMember) delete Tabs?.Projects;
    if (!!sameMember) Tabs.Projects = 'projects';
    console.log('memberid', memberid);

    if(data){
      AfterFetch(data);
    }
    else{
      fetchUserProfile({
        member: { type: 'member_id', value: memberid! },
      },
      )
      .unwrap()
      .then((res) => {
        AfterFetch(res);
      })
      .catch((err) => {
        console.error(err);
      });
    }
    
  }, [memberid]);

  const isProfile = tabActive === Tabs.Profile;

  const handleEditOpen = () => {
    dispatch(editProfileToggle(true));
  };

  const handleCloseEdit = () => {
    dispatch(editProfileToggle(false));
  };

  return isLoading ? (
    <Loader />
  ) : (
    <ContributorLayout
      className={isProfile && styles.withSidebar}
      hideSidebar={isProfile}
    >
      <Header className={styles.header_main} hello />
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
            <div>
              {/* <Button color="green" onClick={handleEditOpen}>
                <MedalIcon />
                <span>Edit Profile</span>
              </Button> */}
              <Button
                color="green"
                className={styles.credentialsBtn}
                onClick={() => {
                  if (!streamId) {
                    return toast(
                      'Failure',
                      5000,
                      'No verifiable credentials claimed on this platform',
                      ''
                    )();
                  }
                  window.open('https://cerscan.com/mainnet/stream/' + streamId, '_blank');
                }}
              >
                <MedalIcon />
                <span>Credentials</span>
              </Button>
            </div>
          )}
          {tabActive === Tabs.Clans && (
            <Button color='green' className={styles.createClanBtn} onClick={clanPopup.open}>
              <PlusIcon />
              <span>Create Clan</span>
            </Button>
          )}
          {/* {tabActive === Tabs.Projects && <ProjectCreator />} */}
          {/* {tabActive === Tabs.Clans && (
            <Button color="green" onClick={clanPopup.open}>
              <PlusIcon />
              <span>Create Clan</span>
            </Button>
          )} */}
        </header>
        {tabActive === Tabs.Profile && <ProfileIndex userData={userData} />}
        {tabActive === Tabs.Projects && <ProfileProjects />}
        {tabActive === Tabs.Clans && <ProfileClans />}
      </div>
      <PopupBox active={clanPopup.active} onClose={clanPopup.close}>
        <ClanSetup onClose={clanPopup.close} />
      </PopupBox>
      <PopupBox active={isEditProfile} onClose={handleCloseEdit}>
        <EditProfile onClose={handleCloseEdit} />
      </PopupBox>
    </ContributorLayout>
  );
};

export default Profile;
