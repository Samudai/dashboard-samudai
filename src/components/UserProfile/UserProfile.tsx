import { useEffect, useState } from 'react';
import UserControls from './UserControls';
import UserInfo from './UserInfo';
import UserSettings from './UserSettings';
import { changeProfilePicture } from 'store/features/common/slice';
import { useLazyGetDaoQuery } from 'store/services/Dao/dao';
import { getMemberByIdResponse } from 'store/services/userProfile/model';
import { useGetMemberByIdMutation } from 'store/services/userProfile/userProfile';
import { useTypedDispatch } from 'hooks/useStore';
import styles from './styles/UserProfile.module.scss';
import UserStat from './UserStat';

const UserProfile: React.FC = () => {
  const [fetchUserProfile] = useGetMemberByIdMutation();
  const dispatch = useTypedDispatch();
  const [userData, setUserData] = useState<getMemberByIdResponse>(
    {} as getMemberByIdResponse
  );
  const [totalDaos, setTotalDaos] = useState<number>(0);
  useEffect(() => {
    const localData = localStorage.getItem('signUp');
    const parsedData = JSON.parse(localData!);
    const id = parsedData.member_id;
    fetchUserProfile({
      member: {
        type: 'member_id',
        value: id,
      },
    })
      .unwrap()
      .then((res) => {
        console.log({ res });
        dispatch(
          changeProfilePicture({
            profilePicture: res.data?.member?.profile_picture || '',
          })
        );
        setUserData(res);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  const [getDao] = useLazyGetDaoQuery();
  const fetchDao = async () => {
    const localData = localStorage.getItem('signUp');
    const parsedData = !!localData && JSON.parse(localData);
    const member_id = !!parsedData && parsedData.member_id;
    if (!!member_id) {
      try {
        const response = await getDao(member_id).unwrap();
        console.log('response:', response);
        const dao = response?.data?.length;
        setTotalDaos(dao! || 0);
      } catch (err) {
        console.error(err);
      }
    }
  };
  useEffect(() => {
    fetchDao();
  }, []);

  return (
    <div className={styles.root} data-role="user-profile">
      <div className={styles.wrapper}>
        <div className={styles.info}>
          <UserInfo userData={userData} />
        </div>
        <div className={styles.controls}>
          <UserControls call feed />
        </div>
        <div className={styles.stat}>
          <UserStat />
        </div>
        {/* <div style={{ color: 'white' }}>
          <div>Connections {'0'}</div>
          <div>Clans {'0'}</div>
          <div>DAO {totalDaos}</div>
        </div> */}
        {/* <div className="user-profile__extra">
          <UserExtra userData={userData} />
        </div> */}
        <div className={styles.settings}>
          <UserSettings />
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
