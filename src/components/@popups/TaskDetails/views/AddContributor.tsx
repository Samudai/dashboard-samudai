import React from 'react';
import { TaskResponse } from '@samudai_xyz/gateway-consumer-types/';
import dayjs from 'dayjs';
import { mockup_users } from 'root/mockup/users';
import { useAssignTaskMutation } from 'store/services/projects/tasks';
import Button from 'ui/@buttons/Button/Button';
import EyeIcon from 'ui/SVG/EyeIcon';
import PlusIcon from 'ui/SVG/PlusIcon';
import UserInfo from 'ui/UserInfo/UserInfo';
import { toast } from 'utils/toast';
import { IUser } from 'utils/types/User';
import { getMemberId } from 'utils/utils';
import styles from '../styles/AddContributor.module.scss';

interface IMember {
  member_id: string;
  username: string;
  profile_picture?: string | null;
}
interface AddContributorProps {
  onShowProfile: (profile: IMember) => void;
  user: IMember[] | undefined;
  task?: TaskResponse;
  getTaskDetails?: () => void;
  onClose?: () => void;
}

const AddContributor: React.FC<AddContributorProps> = ({
  onShowProfile,
  user,
  task,
  getTaskDetails,
  onClose,
}) => {
  const [assignTask] = useAssignTaskMutation();
  const handleAddDelete = async (id: string, type: 'add' | 'delete') => {
    try {
      const res = await assignTask({
        taskAssign: {
          type: 'member',
          task_id: task?.task_id!,
          assignee_member:
            type === 'add'
              ? [...task?.assignee_member!, id]
              : (task?.assignee_member || []).filter((item) => item !== id),
          assignee_clan: [],
          updated_by: getMemberId(),
        },
      }).unwrap();
      await getTaskDetails?.();
      // onClose?.();
    } catch (err: any) {
      toast('Failure', 5000, 'Someting went wrong', err?.data?.message);
    }
  };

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
                {/* <button
                  className={styles.eyeBtn}
                  onClick={onShowProfile.bind(null, user)}
                >
                  <EyeIcon />
                </button> */}
                {!task?.assignee_member?.includes(user?.member_id) ? (
                  <Button
                    color="orange"
                    className={styles.addBtn}
                    onClick={() => handleAddDelete(user?.member_id, 'add')}
                  >
                    <PlusIcon />
                    <span>Add</span>
                  </Button>
                ) : (
                  <Button
                    color="lavender"
                    className={styles.addBtn}
                    onClick={() => handleAddDelete(user?.member_id, 'delete')}
                  >
                    <PlusIcon />
                    <span>Remove</span>
                  </Button>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </React.Fragment>
  );
};

export default AddContributor;
