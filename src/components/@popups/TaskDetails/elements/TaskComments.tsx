import { useState } from 'react';
import useInput from 'hooks/useInput';
import FileInput from 'ui/@form/FileInput/FileInput';
import TextArea from 'ui/@form/TextArea/TextArea';
import AttachmentIcon from 'ui/SVG/AttachmentIcon';
import SendIcon from 'ui/SVG/SendIcon';
import TaskCommentItem from './TaskCommentItem';
import styles from '../styles/TaskComments.module.scss';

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

interface TaskCommentsProps {
  showComments: boolean;
  comments?: Comment[];
}

const TaskComments: React.FC<TaskCommentsProps> = ({ showComments, comments }) => {
  const [text, setText] = useInput<HTMLTextAreaElement>('');
  const [files, setFiles] = useState<File[]>([]);

  return (
    <div className={styles.root}>
      <div className={styles.panel}>
        <TextArea
          placeholder="Comment"
          className={styles.textarea}
          value={text}
          onChange={setText}
        />
        <div className={styles.controls}>
          <button className={styles.emojiBtn}>
            <img src="/img/icons/chat-emoji.svg" alt="emoji" />
          </button>
          <FileInput>
            <button className={styles.fileBtn}>
              <AttachmentIcon />
            </button>
          </FileInput>
          <button className={styles.sendBtn}>
            <SendIcon />
            <span>Send</span>
          </button>
        </div>
      </div>
      {showComments && (
        <ul className={styles.comments}>
          {comments?.map((comment) => (
            <TaskCommentItem comment={comment} />
          ))}
          {/* <TaskCommentItem />
          <TaskCommentItem />
          <TaskCommentItem /> */}
        </ul>
      )}
    </div>
  );
};

export default TaskComments;
