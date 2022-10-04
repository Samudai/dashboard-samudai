import React from 'react';
import dayjs from 'dayjs';
import { mockup_users } from 'root/mockup/users';
import Button from 'ui/@buttons/Button/Button';
import EyeIcon from 'ui/SVG/EyeIcon';
import PlusIcon from 'ui/SVG/PlusIcon';
import UserInfo from 'ui/UserInfo/UserInfo';
import { IUser } from 'utils/types/User';
import styles from '../styles/AddContributor.module.scss';

interface IMember {
  member_id: string;
  username: string;
  profile_picture?: string;
}
interface AddContributorProps {
  onShowProfile: (profile: IMember) => void;
  user: IMember[] | undefined;
}

const AddContributor: React.FC<AddContributorProps> = ({ onShowProfile, user }) => {
  return (
    <React.Fragment>
      <h3 className={styles.head}>Add Contributors</h3>
      <ul className={styles.list}>
        {user?.map((user) => (
          <li className={styles.item} key={user.member_id}>
            {/* <div className={styles.itemHead}>
              <p>Members since {dayjs(user.created_at).format('DD, MMM YYYY')}</p>
            </div> */}
            <div className={styles.itemCard}>
              <div className={styles.itemLeft}>
                <UserInfo className={styles.userInfo} data={user} />
              </div>
              <div className={styles.itemRight}>
                <button
                  className={styles.eyeBtn}
                  onClick={onShowProfile.bind(null, user)}
                >
                  <EyeIcon />
                </button>
                <Button color="orange" className={styles.addBtn}>
                  <PlusIcon />
                  <span>Add</span>
                </Button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </React.Fragment>
  );
};

export default AddContributor;
