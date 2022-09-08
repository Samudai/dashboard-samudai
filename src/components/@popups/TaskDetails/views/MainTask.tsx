import { useState } from 'react';
import TaskAttachments from '../elements/TaskAttachments';
import TaskComments from '../elements/TaskComments';
import TaskInfo from '../elements/TaskInfo';
import TaskSubtasks from '../elements/TaskSubtasks';
import clsx from 'clsx';
import { IProject, ITask } from 'root/@types/Project';
import Button from 'ui/@buttons/Button/Button';
import Checkbox from 'ui/@form/Checkbox/Checkbox';
import Members from 'ui/Members/Members';
import AttachmentIcon from 'ui/SVG/AttachmentIcon';
import PenIcon from 'ui/SVG/PenIcon';
import PlusIcon from 'ui/SVG/PlusIcon';
import UserInfo from 'ui/UserInfo/UserInfo';
import UserSkill from 'ui/UserSkill/UserSkill';
import { toCamelCase } from 'utils/format';
import styles from '../styles/MainTask.module.scss';

interface MainTaskProps {
  task: ITask;
  project: IProject;
}

const MainTask: React.FC<MainTaskProps> = ({ task, project }) => {
  const [showComments, setShowComments] = useState(false);

  return (
    <div className={clsx(styles.main, styles[toCamelCase(task.status)])}>
      <header className={styles.head}>
        <h3 className={styles.headTitle}>Task Details</h3>
        <button className={styles.headBtn}>
          <PenIcon />
        </button>
      </header>
      <p className={styles.name}>{task.title}</p>
      {/* Task Info */}
      <TaskInfo category={task.category} deadline={task.deadline} status={task.status} />
      <h4 className={styles.subtitle}>Description</h4>
      <p className={styles.description}>{task.description}</p>
      {/* Comments */}
      <div className={styles.comments}>
        <div className={styles.commentsHead}>
          <h4 className={styles.subtitle}>Comments</h4>
          <button
            className={styles.commentsAllBtn}
            onClick={setShowComments.bind(null, !showComments)}
          >
            {showComments ? 'Hide All' : 'See All'}
          </button>
        </div>
        <TaskComments showComments={showComments} />
      </div>
      {/* Labels */}
      <h4 className={styles.subtitle}>Labels</h4>
      <div className={styles.labels}>
        <ul className={styles.labelsList}>
          {task.labels.map((label) => (
            <UserSkill className={styles.labelsItem} skill={label} />
          ))}
          <li className={styles.labelsAdd}>
            <PlusIcon />
            <span>Add tech stack</span>
          </li>
        </ul>
      </div>
      {/* Contributors */}
      <h4 className={clsx(styles.subtitle, styles.gray)}>Contributors</h4>
      <div className={styles.contributors}>
        <Members
          className={styles.contributorsList}
          users={task.contributors.map((u) => u.avatar)}
        />
        <Button color="orange" className={styles.contributorsBtn}>
          <PlusIcon />
          <span>Add</span>
        </Button>
      </div>
      {/* Manager */}
      <div className={styles.manager}>
        <UserInfo className={styles.managerInfo} data={project.manager} />
        <button className={styles.managerBtn}>
          <img src="/img/icons/user-edit.svg" alt="user-edit" />
          <span>Project Manager</span>
        </button>
      </div>
      {/* Sub Tasks */}
      <div className={styles.task}>
        <h4 className={styles.subtitle}>Sub Tasks</h4>
        <p className={styles.taskCount}>3</p>
        <Checkbox className={styles.taskCheckbox} active />
      </div>
      <TaskSubtasks />
      {/* Attachments */}
      <h4 className={styles.attachmentsTitle}>
        <AttachmentIcon />
        <p className={styles.subtitle}>Attachments</p>
        <strong>{task.attachments.length}</strong>
      </h4>
      <TaskAttachments />
    </div>
  );
};

export default MainTask;
