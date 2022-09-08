import { useState } from 'react';
import Popup from '../components/Popup/Popup';
import MainTask from './views/MainTask';
import { IProject, ITask } from 'types/Project';
import styles from './styles/TaskDetails.module.scss';

interface TaskDetailsProps {
  task?: ITask;
  project: IProject;
}

enum Tabs {
  MAIN,
  ADD_CONTRIBUTOR,
  USER_PROFILE,
}

const TaskDetails: React.FC<TaskDetailsProps> = ({ project, task }) => {
  const [activeTab, setActiveTab] = useState<Tabs>(Tabs.MAIN);

  return task ? (
    <Popup className={styles.root}>
      <MainTask task={task} project={project} />
    </Popup>
  ) : null;
};

export default TaskDetails;
