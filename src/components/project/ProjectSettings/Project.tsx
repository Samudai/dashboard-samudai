import React, { useState } from 'react';
import AccessManagmentItem from 'components/@pages/settings/AccessManagmentItem';
import Button from 'ui/@buttons/Button/Button';
import Input from 'ui/@form/Input/Input';
import styles from '../styles/Project.module.scss';
import { mockup_users } from 'root/mockup/users';
import UserInfo from 'ui/UserInfo/UserInfo';
import clsx from 'clsx';

interface ProjectProps {

}
interface ProjectProps {}

const ProjectSettingsProject: React.FC<ProjectProps> = (props) => {
  const [formData, setFormData] = useState({
    title: 'Mibile App',
  });

  const handleTitle = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, title: e.target.value });
  };

  return (
    <div className={styles.root}>
      <AccessManagmentItem className={styles.centerItem} title="Name project">
        <Input
          placeholder="Project title"
          value={formData.title}
          onChange={handleTitle}
        />
      </AccessManagmentItem>
      <AccessManagmentItem title="Integrations">
        <ul className={styles.integrations}>
          <li className={styles.integrationsItem}>
            <button className={styles.integrationsBtn}>
              <img src="/img/socials/github.svg" alt="icon" />
              <span>GitHub</span>
            </button>
          </li>
          <li className={styles.integrationsItem}>
            <button className={styles.integrationsBtn}>
              <img src="/img/socials/trello.svg" alt="icon" />
              <span>Trello</span>
            </button>
          </li>
        </ul>
      </AccessManagmentItem>
      <AccessManagmentItem className={styles.membersItem} title="Members">
        <ul className={clsx(styles.users, 'orange-scrollbar')}>
          {mockup_users.map(user => (
            <li className={styles.usersItem} key={user.id}>
              <div className={styles.usersLeft}>
                <UserInfo 
                  data={{
                    member_id: user.link,
                    username: user.fullname,
                    profile_picture: user.avatar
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
}

export default ProjectSettingsProject;