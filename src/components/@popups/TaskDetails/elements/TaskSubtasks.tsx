import CloseButton from 'ui/@buttons/Close/Close';
import Checkbox from 'ui/@form/Checkbox/Checkbox';
import PlusIcon from 'ui/SVG/PlusIcon';
import styles from '../styles/TaskSubtasks.module.scss';

export type SubTask = {
  subtask_id: string;
  task_id: string;
  title: string;
  completed: boolean;
  created_at?: string;
  updated_at?: string;
};
interface TaskSubtasksProps {
  subtasks?: SubTask[];
}

const temp = [
  {
    done: true,
    target: 'Sub Task 1 Lrem ipsum dolor sit amet Lrem ipsum dolor sit amet',
  },
  { done: false, target: 'Sub Task 2 Lrem ipsum dolor sit amet' },
  {
    done: false,
    target: 'Sub Task 3 Lrem ipsum dolor sit amet Lrem ipsum dolor sit amet',
  },
];

const TaskSubtasks: React.FC<TaskSubtasksProps> = ({ subtasks }) => {
  return (
    <div className={styles.root}>
      <ul className={styles.list}>
        {subtasks?.map((subtask) => (
          <li className={styles.item}>
            <Checkbox className={styles.checkbox} active={subtask.completed} />
            <p className={styles.title}>
              {subtask.title} <CloseButton className={styles.removeBtn} />
            </p>
          </li>
        ))}
      </ul>
      <button className={styles.addBtn}>
        <PlusIcon />
        <span>Add Sub Task</span>
      </button>
    </div>
  );
};

export default TaskSubtasks;
