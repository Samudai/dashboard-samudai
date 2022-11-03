import styles from '../styles/TaskCommentItem.module.scss';

interface TaskCommentItemProps {
  comment: Comment;
}

export type Comment = {
  id: string;
  link_id: string;
  body: string;
  author: string;
  type: CommentType;

  tagged_members?: string[];

  created_at?: string;
  updated_at?: string;
};

export enum CommentType {
  TASK = 'task',
  PROJECT = 'project',
}

const TaskCommentItem: React.FC<TaskCommentItemProps> = ({ comment }) => {
  return (
    <div className={styles.root}>
      <div className={styles.left}>
        <div className={styles.img}>
          <img src="/img/icons/user-1.png" alt="user" className="img-cover" />
        </div>
      </div>
      <div className={styles.right}>
        <h4 className={styles.name}>{comment.author}</h4>
        <p className={styles.message}>{comment.body}</p>
      </div>
    </div>
  );
};

export default TaskCommentItem;
