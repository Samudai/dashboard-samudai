import { useEffect, useState } from 'react';
import Select from 'react-select';
import { updateActivity } from '../../../utils/activity/updateActivity';
import Popup from '../components/Popup/Popup';
import PopupSubtitle from '../components/PopupSubtitle/PopupSubtitle';
import PopupTitle from '../components/PopupTitle/PopupTitle';
import { ActivityEnums } from '@samudai_xyz/gateway-consumer-types';
import clsx from 'clsx';
import { selectActiveDao } from 'store/features/common/slice';
import { useCreateDiscussionMutation } from 'store/services/Discussion/discussion';
import { useLazySearchMemberQuery } from 'store/services/Search/Search';
import store from 'store/store';
import useDebounce from 'hooks/useDebounce';
import useInput from 'hooks/useInput';
import { useTypedSelector } from 'hooks/useStore';
import Button from 'ui/@buttons/Button/Button';
import Input from 'ui/@form/Input/Input';
import Radio from 'ui/@form/Radio/Radio';
import TextArea from 'ui/@form/TextArea/TextArea';
import Members from 'ui/Members/Members';
import PlusIcon from 'ui/SVG/PlusIcon';
import { RequestType } from 'utils/activity/sendActivityUpdate';
import mixpanel from 'utils/mixpanel/mixpanelInit';
import { toast } from 'utils/toast';
import { DiscussionType } from 'utils/types/Discussions';
import { IUser } from 'utils/types/User';
import { getMemberId } from 'utils/utils';
import ParticipantsAdd from './ParticipantsAdd';
import styles from './styles/DiscussionsCreate.module.scss';

interface IMember {
  member_id: string;
  username: string;
  profile_picture?: string | null;
}

interface DiscussionsCreateProps {
  onClose: () => void;
  fetchDiscussions: () => void;
}

const DiscussionsCreate: React.FC<DiscussionsCreateProps> = ({
  onClose,
  fetchDiscussions,
}) => {
  const [createDiscussion] = useCreateDiscussionMutation();
  const [search, setSearch, _, clearSearch] = useInput('');
  const [searchMember] = useLazySearchMemberQuery();
  const [asigneeUsers, setAsigneeUsers] = useState<IMember[]>([]);
  const activeDao = useTypedSelector(selectActiveDao);
  const localData = localStorage.getItem('signUp');
  const member_id =
    JSON.parse(localData!) && JSON.parse(localStorage.getItem('signUp')!).member_id;
  const [topic, setTopic] = useInput('');
  const [description, setDescription] = useInput<HTMLTextAreaElement>('');
  const [showParticipants, setShowParticipants] = useState(false);
  const [participants, setParticipants] = useState<IUser[]>([]);
  const [associated, setAssociated] = useState<DiscussionType>(DiscussionType.Project);

  const fun = async () => {
    if (search.length < 3) return setAsigneeUsers([] as IMember[]);
    try {
      const res = await searchMember(search).unwrap();
      setAsigneeUsers(res?.data || ([] as IMember[]));
    } catch (err) {
      console.error(err);
    }
  };

  const searchFun = useDebounce(fun, 500);

  useEffect(() => {
    searchFun(undefined);
  }, [search]);

  const handleToggleParticipants = (user: IUser) => {
    if (participants.some((p) => p.id === user.id)) {
      setParticipants(participants.filter((p) => p.id !== user.id));
    } else {
      setParticipants([...participants, user]);
    }
  };

  const handleSubmit = () => {
    if (!topic || !description) {
      toast('Failure', 5000, 'Input Field cannot be empty', '')();
      return;
    }

    try {
      createDiscussion({
        discussion: {
          dao_id: activeDao,
          topic,
          description,
          created_by: member_id,
          category: associated,
          closed: false,
        },
      })
        .unwrap()
        .then((res) => {
          console.log(res);
          mixpanel.track('create_discussion', {
            discussion_id: res.data.id,
            dao_id: activeDao,
            topic: topic,
            created_by: member_id,
            category: associated,
            closedStatus: false,
            timestamp: new Date().toUTCString(),
          });
          fetchDiscussions();
          updateActivity({
            dao_id: activeDao,
            member_id: getMemberId(),
            project_id: '',
            task_id: '',
            discussion_id: res.data.discussion_id,
            job_id: '',
            payment_id: '',
            bounty_id: '',
            action_type: ActivityEnums.ActionType.DISCUSSION_ADDED,
            visibility: ActivityEnums.Visibility.PUBLIC,
            member: {
              username: store.getState().commonReducer?.member?.data.username || '',
              profile_picture:
                store.getState().commonReducer?.member?.data.profile_picture || '',
            },
            dao: {
              dao_name: store.getState().commonReducer?.activeDaoName || '',
              profile_picture: store.getState().commonReducer?.profilePicture || '',
            },
            project: {
              project_name: '',
            },
            task: {
              task_name: '',
            },
            action: {
              message: '',
            },
            metadata: {
              title: topic,
              id: res.data.discussion_id,
            },
          });
          onClose();
        })
        .catch((err) => {
          console.error(err);
        });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Popup className={styles.root}>
      <PopupTitle
        icon="/img/icons/write.png"
        title={
          <>
            Сreate <strong>New</strong> Discussions
          </>
        }
      />
      <Input
        placeholder="Topic"
        title="Topic"
        className={styles.topic}
        value={topic}
        onChange={setTopic}
      />
      <PopupSubtitle className={styles.subtitle} text="Description" />
      <TextArea
        placeholder="Description"
        value={description}
        onChange={setDescription}
        className={styles.description}
      />
      {/* <div className={styles.row}>
        <PopupSubtitle text="Participants" />
        <Button
          color="orange"
          className={styles.addBtn}
          onClick={setShowParticipants.bind(null, !showParticipants)}
        >
          <PlusIcon />
          <span>Add</span>
        </Button>
      </div>
      {showParticipants && (
         <div className={styles.participants}>
           <Members className={styles.members} users={asigneeUsers} /> 
          <Input
            title="Seacrh Contributors"
            value={search}
            onChange={setSearch}
            placeholder="Search Contributors"
          />
          // {/* <ParticipantsAdd
          //   participants={participants}
          //   toggleParticipants={handleToggleParticipants}
          // /> 
        </div>
      )} */}
      <PopupSubtitle className={styles.subtitle} text="Associated with" />
      <ul className={styles.type}>
        {Object.values(DiscussionType).map((type) => (
          <li
            className={clsx(
              styles.typeItem,
              type === associated && styles.typeItemActive
            )}
            onClick={() => setAssociated(type)}
            key={type}
          >
            <Radio checked={type === associated} className={styles.typeRadio} />
            <p className={styles.typeName}>{type}</p>
          </li>
        ))}
      </ul>
      <Button color="green" className={styles.submit} onClick={handleSubmit}>
        <span>Post</span>
      </Button>
    </Popup>
  );
};

export default DiscussionsCreate;
