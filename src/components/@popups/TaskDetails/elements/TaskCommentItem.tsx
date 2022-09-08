import styles from '../styles/TaskCommentItem.module.scss';

interface TaskCommentItemProps {}

const TaskCommentItem: React.FC<TaskCommentItemProps> = (props) => {
  return (
    <div className={styles.root}>
      <div className={styles.left}>
        <div className={styles.img}>
          <img src="/img/icons/user-1.png" alt="user" className="img-cover" />
        </div>
      </div>
      <div className={styles.right}>
        <h4 className={styles.name}>Alena Williams</h4>
        <p className={styles.message}>
          I live in any area that drives experience — whether it’s initial exploration,
          critically refining ...
        </p>
      </div>
    </div>
  );
};

export default TaskCommentItem;
