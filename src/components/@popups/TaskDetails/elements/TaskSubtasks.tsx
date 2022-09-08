import Checkbox from 'ui/@form/Checkbox/Checkbox';
import PlusIcon from 'ui/SVG/PlusIcon';
import styles from '../styles/TaskSubtasks.module.scss';

interface TaskSubtasksProps {

}

const temp = [
  { done: true, target: "Sub Task 1 Lrem ipsum dolor sit amet Lrem ipsum dolor sit amet" },
  { done: false, target: "Sub Task 2 Lrem ipsum dolor sit amet" },
  { done: false, target: "Sub Task 3 Lrem ipsum dolor sit amet Lrem ipsum dolor sit amet" },
]

const TaskSubtasks: React.FC<TaskSubtasksProps> = (props) => {
  return (
    <div className={styles.root}>
      <ul className={styles.list}>
        {temp.map(subtask => (
          <li className={styles.item}>
            <Checkbox className={styles.checkbox} active={subtask.done} />
            <p className={styles.target}>{subtask.target}</p>
          </li>
        ))}
      </ul>
      <button className={styles.addBtn}>
        <PlusIcon />
        <span>Add Sub Task</span>
      </button>
    </div>
  );
}

export default TaskSubtasks;