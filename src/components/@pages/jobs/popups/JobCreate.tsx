import { useState } from 'react';
import Select from 'react-select';
import { DefaultTask, generateDefaultTask } from '../utils/generateDefaultTask';
import { getDefaultCreateData } from '../utils/getDefaultCreateData';
import { contactsSelectStyles, departmentSelectStyles } from '../utils/job-select.styles';
import clsx from 'clsx';
import { Dayjs } from 'dayjs';
import { members } from 'root/members';
import Popup from 'components/@popups/components/Popup/Popup';
import Button from 'ui/@buttons/Button/Button';
import Checkbox from 'ui/@form/Checkbox/Checkbox';
import Input from 'ui/@form/Input/Input';
import Radio from 'ui/@form/Radio/Radio';
import TextArea from 'ui/@form/TextArea/TextArea';
import DatePicker from 'ui/@form/date-picker/date-picker';
import Highlighter from 'ui/Highlighter/Highlighter';
import InformationIcon from 'ui/SVG/InformationIcon';
import Magnifier from 'ui/SVG/Magnifier';
import PlusIcon from 'ui/SVG/PlusIcon';
import { Github2 } from 'ui/SVG/socials';
import TabNavigation from 'ui/TabNavigation/TabNavigation';
import { JobRole, JobType } from 'utils/types/Jobs';
import { ISkill } from 'utils/types/User';
import { toggleArrayItem } from 'utils/use';
import JobAttachment from '../JobAttachment';
import JobSkills from '../JobSkills';
import JobTask from '../JobTask';
import styles from '../styles/JobCreate.module.scss';
import JobTags, { TagType } from '../JobTags';

interface JobCreateProps {}

const JobCreate: React.FC<JobCreateProps> = () => {
  const [currentTab, setCurrentTab] = useState(JobType.PROJECT);
  const [formData, setFormData] = useState(getDefaultCreateData());
  const [contactsInput, setContactsInput] = useState('');
  const [payoutValue, setPayoutValue] = useState('');
  const [payoutCurrency, setPayoutCurrency] = useState({ value: 'USDT' });
  const [attachments, setAttachments] = useState<File[]>([]);
  const [tasks, setTasks] = useState<DefaultTask[]>([]);
  const [skills, setSkills] = useState<ISkill[]>([]);
  const [tags, setTags] = useState<TagType[]>([]);

  const handleInput = (name: keyof typeof formData) => {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFormData({ ...formData, [name]: e.target.value });
    };
  };

  const handleCaptain = (value: boolean) => {
    setFormData({ ...formData, captain: value });
  };

  const handleDeadlines = (name: 'startDate' | 'endDate') => {
    return (date: Dayjs | null) => {
      setFormData({ ...formData, [name]: date });
    };
  };

  const handleRole = (role: JobRole) => {
    setFormData({ ...formData, openTo: toggleArrayItem(formData.openTo, role) });
  };

  const handleGenTask = () => {
    setTasks([...tasks, generateDefaultTask()]);
  };

  const handleTaskChange = (id: number, task: DefaultTask) => {
    setTasks(tasks.map((t, idx) => (id === idx ? task : t)));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  return (
    <Popup className={styles.root}>
      <header className={styles.head}>
        <h2 className={styles.titleMain} data-title>What do you want to publish?</h2>
      </header>
      <TabNavigation className={styles.tabs}>
        {Object.values(JobType).map((type) => (
          <TabNavigation.Button
            className={styles.tabsItem}
            active={type === currentTab}
            onClick={setCurrentTab.bind(null, type)}
            key={type}
          >
            {type}
          </TabNavigation.Button>
        ))}
      </TabNavigation>
      <form className={styles.form} onSubmit={handleSubmit}>
        {/* Title */}
        <div className={styles.item}>
          <h3 className={styles.title}>Title of Job</h3>
          <Input
            className={styles.input}
            value={formData.title}
            onChange={handleInput('title')}
          />
        </div>
        {/* Description */}
        <div className={styles.item}>
          <h3 className={styles.title}>Description</h3>
          <TextArea
            title="Description"
            className={styles.descriptionArea}
            value={formData.description}
            onChange={handleInput('description')}
          />
        </div>
        {/* Department */}
        <div className={styles.item}>
          <h3 className={styles.title}>Department</h3>
          <Select
            value={formData.department}
            classNamePrefix="rs"
            styles={departmentSelectStyles}
            options={['department1', 'department2'].map((d) => ({ value: d }))}
            formatOptionLabel={(data) => (
              <div className={styles.select_department_value}>{data.value}</div>
            )}
          />
        </div>
        {/* Captain */}
        {currentTab !== JobType.BOUNTY && (
          <div className={styles.item}>
            <h3 className={styles.title}>
              Do you need Captain? <InformationIcon data-icon-info />
            </h3>
            <ul className={styles.captain}>
              {[true, false].map((value, id) => (
                <li
                  className={styles.captainItem}
                  data-active={formData.captain === value}
                  onClick={handleCaptain.bind(null, value)}
                  key={value ? 'Yes' : 'No'}
                >
                  <Radio
                    checked={value === formData.captain}
                    className={styles.captainItemRadio}
                  />
                  <p className={styles.captainItemValue}>{value ? 'Yes' : 'No'}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
        {/* Contacts */}
        <div className={styles.item}>
          <h3 className={styles.title}>Point of Contact</h3>
          <div className={styles.contacts}>
            <Magnifier className={styles.contacts_icon} />
            <Select
              className={styles.contacts_select}
              classNamePrefix="rs"
              styles={contactsSelectStyles}
              options={members.map((m) => ({ ...m, value: m.username }))}
              inputValue={contactsInput}
              onInputChange={setContactsInput}
              formatOptionLabel={(data) => (
                <div className={styles.contacts_u}>
                  <div className={styles.contacts_u_photo}>
                    <img
                      src={data.profile_picture}
                      className="img-cover"
                      alt="user avatar"
                    />
                  </div>
                  <p className={styles.contacts_u_name}>
                    <Highlighter search={contactsInput} text={data.username} />
                  </p>
                </div>
              )}
            />
          </div>
        </div>
        {/* Payout */}
        <div className={styles.item}>
          <h3 className={styles.title}>Payout</h3>
          <div className={styles.payout}>
            <Input
              className={styles.payout_input}
              value={payoutValue}
              onChange={(e) => setPayoutValue(e.target.value)}
            />
            <Select
              className={styles.payout_select}
              value={payoutCurrency}
              classNamePrefix="rs"
              styles={{
                ...departmentSelectStyles,
                menu: (base, state) => ({
                  ...departmentSelectStyles.menu?.(base, state),
                  padding: 0,
                  borderRadius: 15,
                }),
              }}
              options={['BTC', 'ETH', 'BUSD'].map((d) => ({ value: d }))}
              formatOptionLabel={(data) => (
                <div className={styles.select_department_value}>{data.value}</div>
              )}
            />
          </div>
        </div>
        {/* Min People */}
        <div className={styles.item}>
          <h3 className={styles.title}>Minimum (Of people required)</h3>
          <Input
            value={formData.minPeople}
            className={clsx(styles.input, styles.peopleInput)}
            onChange={handleInput('minPeople')}
          />
        </div>
        {/* Deadlines */}
        <div className={styles.item}>
          <ul className={styles.deadlines}>
            <li className={styles.deadlinesCol}>
              <h3 className={styles.title}>Start Date</h3>
              <DatePicker
                className={styles.deadlinesDatePicker}
                value={formData.startDate}
                onChange={handleDeadlines('startDate')}
              />
            </li>
            <li className={styles.deadlinesCol}>
              <h3 className={styles.title}>End Date</h3>
              <DatePicker
                className={styles.deadlinesDatePicker}
                value={formData.endDate}
                onChange={handleDeadlines('endDate')}
              />
            </li>
          </ul>
        </div>
        {/* Github */}
        {currentTab !== JobType.BOUNTY && (
          <div className={styles.item}>
            <Input
              placeholder="Link"
              className={styles.githubInput}
              value={formData.github}
              onChange={handleInput('github')}
              icon={
                <div className={styles.githubIcon}>
                  <Github2 />
                </div>
              }
            />
          </div>
        )}
        {/* Attachments */}
        <div className={styles.item}>
          <h3 className={styles.title}>Attachments</h3>
          <JobAttachment files={attachments} onChange={setAttachments} />
        </div>
        {/* Add Task */}
        {currentTab !== JobType.BOUNTY && (
          <div className={styles.item}>
            <div className={styles.addTask}>
              <h3 className={styles.title}>Add a task to your project</h3>
              <button className={styles.addTaskBtn} onClick={handleGenTask}>
                <div className={styles.addTaskBtnIcon}>
                  <PlusIcon />
                </div>
                <p className={styles.addTaskBtnText}>Add Task</p>
              </button>
            </div>
            {tasks.length > 0 && (
              <div className={styles.task_list}>
                {tasks.map((task, id) => (
                  <JobTask
                    data={task}
                    onChange={handleTaskChange.bind(null, id)}
                    key={id}
                  />
                ))}
              </div>
            )}
          </div>
        )}
        {/* Associated */}
        {currentTab === JobType.BOUNTY && (
          <div className={styles.item}>
            <h3 className={styles.title}>Associated Project</h3>
          </div>
        )}
        {/* Open To */}
        <div className={styles.item}>
          <h3 className={styles.title}>Open to:</h3>
          <ul className={styles.openToList}>
            {Object.values(JobRole)
              .concat(['All' as JobRole])
              .map((role) => (
                <li
                  className={styles.openToItem}
                  onClick={handleRole.bind(null, role)}
                  key={role}
                >
                  <Checkbox
                    active={formData.openTo.includes(role)}
                    className={styles.openToCheckbox}
                  />
                  <p className={styles.openToName}>{role}</p>
                </li>
              ))}
          </ul>
        </div>
        {/* Skills */}
        <div className={styles.item}>
          <h3 className={styles.title}>Skills</h3>
          <JobSkills className={styles.skills} data={skills} onChange={setSkills} />
        </div>
        {/* Tags */}
        <div className={styles.item}>
          <h3 className={styles.title}>Tags</h3>
          <JobTags className={styles.tags} data={tags} onChange={setTags} />
        </div>
        {/* Footer */}
        <footer className={styles.foot}>
          <Button className={styles.footCancelBtn} color="black">
            <span>Cancel</span>
          </Button>
          <Button className={styles.footSaveBtn} color="orange">
            <span>Save</span>
          </Button>
        </footer>
      </form>
    </Popup>
  );
};

export default JobCreate;
