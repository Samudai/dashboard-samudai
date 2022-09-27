import { useState } from 'react';
import FormSelect from '../ProjectImport/elements/FormSelect';
import Popup from '../components/Popup/Popup';
import PopupSubtitle from '../components/PopupSubtitle/PopupSubtitle';
import PopupTitle from '../components/PopupTitle/PopupTitle';
import { ProjectEnums } from '@samudai_xyz/gateway-consumer-types';
import dayjs from 'dayjs';
import { IUser } from 'types/User';
import { selectActiveDao, selectRoles } from 'store/features/common/slice';
import { addSingleProject } from 'store/features/projects/projectSlice';
import { getProjectByMemberIdQRequest } from 'store/services/projects/model';
import {
  useAddProjectsByMemberMutation,
  useGetProjectByMemberIdMutation,
} from 'store/services/projects/totalProjects';
import useInput from 'hooks/useInput';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import AddPeople from 'components/@popups/components/elements/AddPeople';
import Button from 'ui/@buttons/Button/Button';
import Checkbox from 'ui/@form/Checkbox/Checkbox';
import Input from 'ui/@form/Input/Input';
import TextArea from 'ui/@form/TextArea/TextArea';
import CalendarIcon from 'ui/SVG/CalendarIcon';
import styles from './ProjectCreate.module.scss';

interface ProjectCreateProps {
  fetch1?: (arg0: getProjectByMemberIdQRequest) => void;
  onClose?: () => void;
}
const departments = [
  { id: 'd7679fb2-c73f-4c76-b3cd-7b33e7f8c48b', name: 'tech' },
  { id: 'd607c3f0-543a-486e-9917-e06a3b145136', name: 'design' },
];
interface dep {
  id: string;
  name: string;
}

const ProjectCreate: React.FC<ProjectCreateProps> = ({ fetch1, onClose }) => {
  const [title, setTitle] = useInput('');
  const [deadline, setDeadline] = useState(dayjs().add(1, 'M'));
  const [bounty, setBounty] = useInput('');
  const [department, setDepartment] = useState<string>('');
  const [text, setText] = useInput<HTMLTextAreaElement>('');
  const [link, setLink] = useInput('');
  const [isOpen, setOpen] = useState(false);
  const [contributors, setContributors] = useState<IUser[]>([]);
  const [leads, setLeads] = useState<IUser[]>([]);
  const dispatch = useTypedDispatch();
  const activeDAO = useTypedSelector(selectActiveDao);
  const roles = useTypedSelector(selectRoles);

  const [addProjectApi] = useAddProjectsByMemberMutation();

  const [getProjects, { data: getProjectsData, isSuccess }] =
    useGetProjectByMemberIdMutation();

  const handleAddProject = () => {
    const localData = localStorage.getItem('signUp');
    const parsedData = !!localData && JSON.parse(localData);
    const member_id = !!parsedData && parsedData.member_id;
    const startDate = new Date();
    const endDate = startDate.setDate(startDate.getDate() + 30);
    addProjectApi({
      project: {
        start_date: startDate.toISOString(), //TODO: timestamp without timeZone
        end_date: new Date(endDate).toISOString(), //TODO: timestamp without timeZone
        title,
        department: departments.find((dep) => dep.name === department)?.id || '',
        // github_repos: [link],
        poc_member_id: member_id,
        visibility: isOpen
          ? ProjectEnums.Visibility.PUBLIC
          : ProjectEnums.Visibility.PRIVATE,
        created_by: member_id,
        link_id: activeDAO,
        description: text,
        type: ProjectEnums.ProjectType.DAO,
        default: false,
        project_id: '',
        completed: false,
      },
    })
      .unwrap() //TODO: add back to reducer
      .then((res) => {
        console.log(res.data);
        dispatch(addSingleProject(res.data));
        fetch1!({
          member_id: member_id,
          daos: [
            {
              dao_id: activeDAO,
              roles,
            },
          ],
        });
        onClose?.();

        // getProjects(
        //{
        //   member_id: member_id,
        //   daos: [
        //     {
        //       dao_id: activeDAO,
        //       roles,
        //     },
        //   ],
        // }
        //);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const handleAddContributor = (user: IUser) => {
    setContributors([...contributors, user]);
  };

  const handleAddLead = (user: IUser) => {
    setLeads([user]);
  };

  return (
    <Popup className={styles.root}>
      <PopupTitle
        icon="/img/icons/line-star.png"
        title={
          <>
            Create <strong>New</strong> Project on Samudai
          </>
        }
      />

      <Input
        value={title}
        className={styles.inputTitle}
        placeholder="Title of project"
        onChange={setTitle}
      />
      <PopupSubtitle className={styles.subtitle} text="Start Date" />
      <ul className={styles.row}>
        <li className={styles.colLeft}>
          <Input
            value={deadline.format('DD MMM YYYY')}
            placeholder="Start Date"
            onChange={setTitle}
            disabled
            controls={
              <button className={styles.inputCalendar}>
                <CalendarIcon />
              </button>
            }
          />
        </li>
      </ul>
      <PopupSubtitle className={styles.subtitle} text="End Date" />
      <ul className={styles.row}>
        <li className={styles.colLeft}>
          <Input
            value={deadline.format('DD MMM YYYY')}
            placeholder="End Date"
            onChange={setTitle}
            disabled
            controls={
              <button className={styles.inputCalendar}>
                <CalendarIcon />
              </button>
            }
          />
        </li>
      </ul>

      <PopupSubtitle className={styles.subtitle} text="Bounty/Payout" />
      <ul className={styles.row}>
        <li className={styles.colLeft}>
          <Input value={bounty} placeholder="$amount" onChange={setBounty} />
        </li>
        <li className={styles.colRight}>
          <AddPeople
            title="Rewiever/Project Lead"
            users={leads}
            onAddUser={handleAddLead}
          />
        </li>
      </ul>

      <PopupSubtitle className={styles.subtitle} text="Department" />
      <FormSelect
        active={department}
        items={departments.map((a) => a.name)}
        onClick={(item) => setDepartment(item)}
      />

      <PopupSubtitle className={styles.subtitle} text="Scope" />
      <TextArea
        placeholder="Type text..."
        className={styles.textarea}
        value={text}
        onChange={setText}
      />

      <div className={styles.github}>
        <div className={styles.githubIcon}>
          <img src="/img/socials/github.svg" alt="github" />
        </div>
        <p className={styles.githubText}>Github Link</p>
      </div>
      <ul className={styles.row}>
        <li className={styles.colLeft}>
          <Input value={link} placeholder="Type link" onChange={setLink} />
        </li>
        <li className={styles.colOpen}>
          <div className={styles.checkbox} onClick={() => setOpen(!isOpen)}>
            <Checkbox value={isOpen} active={isOpen} className={styles.checkboxBlock} />
            <p className={styles.label}>Open to public contributors</p>
          </div>
        </li>
      </ul>

      <Button color="orange" className={styles.submit} onClick={handleAddProject}>
        <span>Create Project</span>
      </Button>
    </Popup>
  );
};

export default ProjectCreate;
