import useInput from 'hooks/useInput';
import { useState } from 'react';
import FileInput from 'ui/@form/FileInput/FileInput';
import TextArea from 'ui/@form/TextArea/TextArea';
import AttachmentIcon from 'ui/SVG/AttachmentIcon';
import SendIcon from 'ui/SVG/SendIcon';
import styles from '../styles/TaskComments.module.scss';
import TaskCommentItem from './TaskCommentItem';

interface TaskCommentsProps {
  showComments: boolean;
}

const TaskComments: React.FC<TaskCommentsProps> = ({ showComments, }) => {
  const [text, setText] = useInput<HTMLTextAreaElement>('');;
  const [files, setFiles] = useState<File[]>([]);

  return (
    <div className={styles.root}>
      <div className={styles.panel}>
        <TextArea 
          placeholder='Comment'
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
          <TaskCommentItem />
          <TaskCommentItem />
          <TaskCommentItem />
        </ul>
      )}
    </div>
  );
}

export default TaskComments;