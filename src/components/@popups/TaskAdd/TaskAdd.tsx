import { useState } from 'react';
import { useParams } from 'react-router-dom';
import Popup from '../components/Popup/Popup';
import PopupSubtitle from '../components/PopupSubtitle/PopupSubtitle';
import PopupTitle from '../components/PopupTitle/PopupTitle';
import AddPeople from '../components/elements/AddPeople';
import { ProjectResponse, Task, TaskResponse } from '@samudai_xyz/gateway-consumer-types';
import clsx from 'clsx';
import dayjs from 'dayjs';
import { IUser } from 'types/User';
import { useCreateTaskMutation } from 'store/services/projects/totalProjects';
import useInput from 'hooks/useInput';
import styles1 from 'components/payments/styles/CurrencySelect.module.scss';
import Button from 'ui/@buttons/Button/Button';
import Input from 'ui/@form/Input/Input';
import Select from 'ui/@form/Select/Select';
import TextArea from 'ui/@form/TextArea/TextArea';
import CalendarIcon from 'ui/SVG/CalendarIcon';
import styles from './TaskAdd.module.scss';

type dynamicColumnType = {
  id: number;
  name: string;
  items: TaskResponse[];
};

interface TaskAddProps {
  close: () => void;
  columns: dynamicColumnType[];
}

const TaskAdd: React.FC<TaskAddProps> = ({ close, columns }) => {
  const { id } = useParams();
  const [createTask] = useCreateTaskMutation();
  const [name, setName] = useInput('');
  const [deadline, setDeadline] = useState(dayjs());
  const [contributors, setContributors] = useState<IUser[]>([]);
  const [description, setDescription] = useInput<HTMLTextAreaElement>('');
  const [bounty, setBounty] = useInput('');
  const [link, setLink] = useInput('');
  const [col, setCol] = useState(columns[0]);

  const handleAddUser = (user: IUser) => {
    setContributors([...contributors, user]);
  };

  const handleSubmit = () => {
    const localData = localStorage.getItem('signUp');
    const parsedData = JSON.parse(localData!);
    const member_id = parsedData.member_id;
    const payload = {
      task: {
        project_id: id!,
        title: name,
        description,
        created_by: member_id as string,
        poc_member_id: member_id as string,
        col: col.id,
        position: 65536,
      },
    };
    try {
      createTask(payload);
      close();
    } catch (e) {
      console.error(e);
    }
  };

  const onClickCol = (item: dynamicColumnType) => {
    setCol(item);
    console.log(col);
  };

  return (
    <Popup className={styles.root}>
      <PopupTitle
        icon="/img/icons/write.png"
        title={
          <>
            Add <strong>New</strong> Task
          </>
        }
      />
      <Input
        className={styles.firstInput}
        value={name}
        placeholder="Task Name"
        onChange={setName}
      />
      <ul className={styles.row} data-row-first>
        <li className={styles.colLeft}>
          <Input
            title="Deadline"
            className={styles.deadline}
            value={deadline.format('DD MMM YYYY')}
            controls={
              <button className={styles.deadlineCalendar}>
                <CalendarIcon />
              </button>
            }
            disabled
          />
        </li>
        <li className={styles.colRight}>
          <AddPeople
            title="Add Contributors"
            className={styles.contributors}
            users={contributors}
            onAddUser={handleAddUser}
          />
        </li>
      </ul>
      <PopupSubtitle className={styles.subtitle} text="Description" />
      <TextArea
        placeholder="Task description"
        className={styles.description}
        value={description}
        onChange={setDescription}
      />
      <PopupSubtitle className={styles.subtitle} text="Select Column" />
      <Select className={clsx(styles1.root)} closeClickItem closeClickOuside>
        <Select.Button className={styles1.btn} arrow>
          <div className={styles1.content}>
            <p className={styles1.name}>{col.name}</p>
          </div>
        </Select.Button>
        <Select.List className={styles1.list}>
          {columns.map((cur) => (
            <Select.Item
              key={cur.id}
              className={styles1.item}
              onClick={() => onClickCol(cur)}
            >
              <div className={styles1.content}>
                <p className={styles1.name}>{cur.name}</p>
              </div>
            </Select.Item>
          ))}
        </Select.List>
      </Select>
      <ul className={styles.row} data-row-second>
        <li className={styles.col}>
          <Input
            title="Bounty/Payout"
            value={bounty}
            placeholder="$amount"
            onChange={setBounty}
          />
        </li>
        <li className={styles.col}>
          <p className={styles.githubTitle}>
            <img src="/img/socials/github.svg" alt="github" />
            <span>Github Branch Link</span>
          </p>
          <Input
            value={link}
            className={styles.link}
            placeholder="Type link"
            onChange={setLink}
          />
        </li>
      </ul>
      <Button color="orange" className={styles.submit} onClick={handleSubmit}>
        <span>Create</span>
      </Button>
    </Popup>
  );
};

export default TaskAdd;
