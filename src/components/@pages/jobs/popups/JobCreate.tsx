import { useState } from 'react';
import { getDefaultCreateData } from '../utils/getDefaultCreateData';
import clsx from 'clsx';
import { Dayjs } from 'dayjs';
import Popup from 'components/@popups/components/Popup/Popup';
import Button from 'ui/@buttons/Button/Button';
import Checkbox from 'ui/@form/Checkbox/Checkbox';
import Input from 'ui/@form/Input/Input';
import Radio from 'ui/@form/Radio/Radio';
import TextArea from 'ui/@form/TextArea/TextArea';
import DatePicker from 'ui/@form/date-picker/date-picker';
import InformationIcon from 'ui/SVG/InformationIcon';
import PlusIcon from 'ui/SVG/PlusIcon';
import { Github2 } from 'ui/SVG/socials';
import TabNavigation from 'ui/TabNavigation/TabNavigation';
import { JobRole, JobType } from 'utils/types/Jobs';
import { toggleArrayItem } from 'utils/use';
import styles from '../styles/JobCreate.module.scss';

interface JobCreateProps {}

const JobCreate: React.FC<JobCreateProps> = () => {
  const [currentTab, setCurrentTab] = useState(JobType.PROJECT);
  const [formData, setFormData] = useState(getDefaultCreateData());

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

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  return (
    <Popup className={styles.root}>
      <header className={styles.head}>
        <h2 className={styles.title}>What do you want to publish?</h2>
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
        </div>
        {/* Add Task */}
        {currentTab !== JobType.BOUNTY && (
          <div className={styles.item}>
            <div className={styles.addTask}>
              <h3 className={styles.title}>Add a task to your project</h3>
              <button className={styles.addTaskBtn}>
                <div className={styles.addTaskBtnIcon}>
                  <PlusIcon />
                </div>
                <p className={styles.addTaskBtnText}>Add Task</p>
              </button>
            </div>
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
