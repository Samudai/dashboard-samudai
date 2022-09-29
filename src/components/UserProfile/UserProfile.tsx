import { useEffect, useState } from 'react';
import UserControls from './elements/UserControls';
import UserExtra from './elements/UserExtra';
import UserInfo from './elements/UserInfo';
import UserSettings from './elements/UserSettings';
import { changeProfilePicture } from 'store/features/common/slice';
import { getMemberByIdResponse } from 'store/services/userProfile/model';
import { useGetMemberByIdMutation } from 'store/services/userProfile/userProfile';
import { useTypedDispatch } from 'hooks/useStore';
import './styles/UserProfile.scss';

const UserProfile: React.FC = () => {
  const [fetchUserProfile] = useGetMemberByIdMutation();
  const dispatch = useTypedDispatch();
  const [userData, setUserData] = useState<getMemberByIdResponse>(
    {} as getMemberByIdResponse
  );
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
  return (
    <div className="user-profile">
      <div className="user-profile__wrapper">
        <div className="user-profile__info">
          <UserInfo userData={userData} />
        </div>
        <div className="user-profile__controls">
          <UserControls call feed />
        </div>
        {/* <div className="user-profile__extra">
          <UserExtra userData={userData} />
        </div> */}
        {/* <div className="user-profile__settings">
          <UserSettings />
        </div> */}
      </div>
    </div>
  );
};

export default UserProfile;
