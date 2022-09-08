import { useState } from 'react';
import FormSelect from '../ProjectImport/elements/FormSelect';
import Popup from '../components/Popup/Popup';
import PopupSubtitle from '../components/PopupSubtitle/PopupSubtitle';
import PopupTitle from '../components/PopupTitle/PopupTitle';
import dayjs from 'dayjs';
import useInput from 'hooks/useInput';
import Checkbox from 'ui/@form/Checkbox/Checkbox';
import Input from 'ui/@form/Input/Input';
import TextArea from 'ui/@form/TextArea/TextArea';
import CalendarIcon from 'ui/SVG/CalendarIcon';
import styles from './ProjectCreate.module.scss';
import Button from 'ui/@buttons/Button/Button';
import AddPeople from 'components/@popups/components/elements/AddPeople';
import { IUser } from 'types/User';

interface ProjectCreateProps {}

const departments = ['Department1', 'Department2', 'Department3', 'Department4'];

const ProjectCreate: React.FC<ProjectCreateProps> = () => {
  const [title, setTitle] = useInput('');
  const [deadline, setDeadline] = useState(dayjs().add(1, 'M'));
  const [bounty, setBounty] = useInput('');
  const [department, setDepartment] = useState(departments[0]);
  const [text, setText] = useInput<HTMLTextAreaElement>('');
  const [link, setLink] = useInput('');
  const [isOpen, setOpen] = useState(false);
  const [contributors, setContributors] = useState<IUser[]>([]);
  const [leads, setLeads] = useState<IUser[]>([]);

  const handleAddContributor = (user: IUser) => {
    setContributors([...contributors, user]);
  };

  const handleAddLead = (user: IUser) => {
    setLeads([...leads, user]);
  };

  return (
    <Popup className={styles.root}>
      <PopupTitle
        icon="/img/icons/line-star.png"
        title={<>Create <strong>New</strong> Project on Samudai</>}
      />

      <Input
        value={title}
        className={styles.inputTitle}
        inputProps={{
          placeholder: 'Title of project',
          onChange: setTitle,
        }}
      />

      <PopupSubtitle className={styles.subtitle} text="Deadline" />
      <ul className={styles.row}>
        <li className={styles.colLeft}>
          <Input
            value={deadline.format('DD MMM YYYY')}
            inputProps={{
              placeholder: 'Title of project',
              onChange: setTitle,
              disabled: true,
            }}
            controls={
              <button className={styles.inputCalendar}>
                <CalendarIcon />
              </button>
            }
          />
        </li>
        <li className={styles.colRight}>
          <AddPeople 
            title='Assign to a contributor'
            users={contributors}
            onAddUser={handleAddContributor}
          />
        </li>
      </ul>

      <PopupSubtitle className={styles.subtitle} text="Bounty/Payout" />
      <ul className={styles.row}>
        <li className={styles.colLeft}>
          <Input
            value={bounty}
            inputProps={{
              placeholder: '$amount',
              onChange: setBounty,
            }}
          />
        </li>
        <li className={styles.colRight}>
          <AddPeople 
            title='Rewiever/Project Lead'
            users={leads}
            onAddUser={handleAddLead}
          />
        </li>
      </ul>

      <PopupSubtitle className={styles.subtitle} text="Department" />
      <FormSelect
        active={department}
        items={departments.filter((d) => d !== department)}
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
          <Input
            value={link}
            inputProps={{
              placeholder: 'Type link',
              onChange: setLink,
            }}
          />
        </li>
        <li className={styles.colOpen}>
          <div className={styles.checkbox} onClick={() => setOpen(!isOpen)}>
            <Checkbox value={isOpen} active={isOpen} className={styles.checkboxBlock} />
            <p className={styles.label}>Open to public contributors</p>
          </div>
        </li>
      </ul>

      <Button color="orange" className={styles.submit}>
        <span>Create Project</span>
      </Button>
    </Popup>
  );
};

export default ProjectCreate;
