import React, { useEffect, useState } from 'react';
import { ProjectResponse } from '@samudai_xyz/gateway-consumer-types';
import clsx from 'clsx';
import dayjs, { Dayjs } from 'dayjs';
import { mockup_users } from 'root/mockup/users';
import { selectActiveDao } from 'store/features/common/slice';
import {
  useLazyCheckGithubReposQuery,
  useLazyGetReposQuery,
} from 'store/services/projects/totalProjects';
import useInput from 'hooks/useInput';
import { useTypedSelector } from 'hooks/useStore';
import AccessManagmentItem from 'components/@pages/settings/AccessManagmentItem';
import PopupSubtitle from 'components/@popups/components/PopupSubtitle/PopupSubtitle';
import Button from 'ui/@buttons/Button/Button';
import Input from 'ui/@form/Input/Input';
import TextArea from 'ui/@form/TextArea/TextArea';
import DatePicker from 'ui/@form/date-picker/date-picker';
import UserInfo from 'ui/UserInfo/UserInfo';
import styles from '../styles/Project.module.scss';

interface ProjectProps {
  project: ProjectResponse;
}

const ProjectSettingsProject: React.FC<ProjectProps> = ({ project }) => {
  const activeDao = useTypedSelector(selectActiveDao);
  const [getRepos] = useLazyGetReposQuery();
  const [checkGithubRepos] = useLazyCheckGithubReposQuery();
  const [connected, setConnected] = useState<boolean>(false);
  const [title, setTitle] = useInput(project.title);
  const [text, setText] = useInput(project.description);
  const [startDate, setStartDate] = useState<Dayjs | null>(dayjs(project.start_date));
  const [deadline, setDeadline] = useState<Dayjs | null>(dayjs(project.end_date));

  useEffect(() => {
    const fun = async () => {
      try {
        const res = await checkGithubRepos(activeDao);
        const val = res?.data?.data?.exists;
        if (val) {
          setConnected(true);
          const repos = getRepos(activeDao);
        }
      } catch (err) {
        console.error(err);
      }
    };
    fun();
  }, [activeDao]);

  useEffect(() => {
    function checkUserData() {
      const localData = localStorage.getItem('githuborg');
      if (!!localData) {
        setConnected(localData === 'true');
      }
    }
    window.addEventListener('storage', checkUserData);
    return () => {
      window.removeEventListener('storage', checkUserData);
    };
  }, []);

  return (
    <div className={styles.root}>
      <AccessManagmentItem className={styles.centerItem} title="Name project">
        <Input
          value={title}
          className={styles.inputTitle}
          placeholder="Title of project"
          onChange={setTitle}
        />
      </AccessManagmentItem>
      <AccessManagmentItem className={styles.centerItem} title="Scope">
        <Input
          placeholder="Type text..."
          className={styles.textarea}
          value={text}
          onChange={setText}
        />
      </AccessManagmentItem>
      {!connected && (
        <AccessManagmentItem title="Integrate">
          <ul className={styles.integrations}>
            <li className={styles.integrationsItem}>
              <button
                className={styles.integrationsBtn}
                onClick={() => {
                  localStorage.setItem('active', activeDao);
                  window.open(
                    'https://github.com/apps/samudai-dev/installations/new?state=test'
                  );
                }}
              >
                <img src="/img/socials/github.svg" alt="icon" />
                <span>GitHub</span>
              </button>
            </li>
          </ul>
        </AccessManagmentItem>
      )}
      <AccessManagmentItem className={styles.centerItem} title="Start Date">
        <ul className={styles.row}>
          <li className={styles.colLeft}>
            <DatePicker value={startDate} onChange={setStartDate} />
          </li>
        </ul>
      </AccessManagmentItem>
      <AccessManagmentItem className={styles.centerItem} title="End Date">
        <ul className={styles.row}>
          <li className={styles.colRight}>
            <DatePicker value={deadline} onChange={setDeadline} />
          </li>
        </ul>
      </AccessManagmentItem>
      <AccessManagmentItem className={styles.membersItem} title="Members">
        <ul className={clsx(styles.users, 'orange-scrollbar')}>
          {mockup_users.map((user) => (
            <li className={styles.usersItem} key={user.id}>
              <div className={styles.usersLeft}>
                <UserInfo
                  data={{
                    member_id: user.link,
                    username: user.fullname,
                    profile_picture: user.avatar,
                  }}
                />
              </div>
              <div className={styles.usersRight}>
                <p className={styles.usersTaskCount}>12</p>
                <p className={styles.usersTaskTitle}>Tasks</p>
              </div>
            </li>
          ))}
        </ul>
      </AccessManagmentItem>

      <AccessManagmentItem className={styles.centerItem} title="Share Project">
        <Button color="lavender" className={styles.shareBtn}>
          <span>Share</span>
        </Button>
      </AccessManagmentItem>
    </div>
  );
};

export default ProjectSettingsProject;
