import React from 'react';
import { useParams } from 'react-router-dom';
import { DiscussionEnums } from '@samudai_xyz/gateway-consumer-types';
import clsx from 'clsx';
import { clear } from 'console';
import { Picker } from 'emoji-mart';
import { useCreateMessageMutation } from 'store/services/Discussion/discussion';
import Loader from 'components/Loader/Loader';
import FileInput from 'ui/@form/FileInput/FileInput';
import TextArea from 'ui/@form/TextArea/TextArea';
import { downloadFile, uploadFile } from 'utils/fileupload/fileupload';
import mixpanel from 'utils/mixpanel/mixpanelInit';
import { toast } from 'utils/toast';
import { FileUploadType, StorageType } from 'utils/types/FileUpload';
import styles from '../styles/ControlPanel.module.scss';

interface ControlPanelProps {
  className?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onSend?: (content: string) => void;
  clear?: () => void;
  fetch?: () => void;
}

const ControlPanel: React.FC<ControlPanelProps> = ({
  className,
  value,
  onChange,
  onSend,
  clear,
  fetch,
}) => {
  const [createMessage] = useCreateMessageMutation();
  const locaData = localStorage.getItem('signUp');
  const [load, setLoad] = React.useState(false);
  const member_id = locaData ? JSON.parse(locaData).member_id : '';
  const { id } = useParams();
  const validExtensions = ['pdf', 'doc', 'csv', 'xlsx', 'docx', 'jpg', 'jpeg', 'png'];

  const handleSend = async () => {
    if (onSend) {
      onSend(value);
      clear && clear?.();
      return;
    }
    const payload = {
      message: {
        discussion_id: id!,
        type: !!value
          ? DiscussionEnums.MessageType.TEXT
          : DiscussionEnums.MessageType.FILE,
        content: value,
        sender_id: member_id,
        attachment_link: null,
        metadata: {},
      },
    };
    try {
      if (payload.message.content === '' && payload.message.type === 'file') {
        toast('Failure', 5000, "You can't send an empty message", '')();
        return;
      }
      const res = await createMessage(payload).unwrap();
      mixpanel.track('create_discussion_message', {
        discussion_id: id!,
        created_by: member_id,
        type_of_message: payload.message.type,
        timestamp: new Date().toUTCString(),
      });
      fetch && (await fetch());
      fetch && fetch();

      clear && clear?.();
    } catch (err: any) {
      toast('Failure', 5000, 'Something went wrong', err?.data?.message)();
    }
  };

  const handleFileLoad = async (file: File | null) => {
    try {
      const ext = file?.name.split('.').pop();
      if (ext && !validExtensions.includes(ext)) {
        toast('Attention', 5000, 'Something went wrong', 'Upload a different file')();
        return;
      }
      if (!file) return toast('Failure', 5000, 'Upload a file', '')();
      if (file?.size > 1e7) return toast('Failure', 5000, 'Upload a smaller file', '')();
      setLoad(true);
      toast('Attention', 5000, 'Uploading file', '')();
      const res = await uploadFile(
        file,
        FileUploadType.DISCUSSIONS,
        StorageType.IPFS,
        id!
      );
      fetch && (await fetch());
      fetch && fetch();
      setLoad(false);
    } catch (err: any) {
      toast('Failure', 5000, 'Something went wrong', err?.data?.message)();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    } else if (e.key === 'Enter' && e.shiftKey) {
      //give a new line on shift enter
      return 13;
    }
  };
  return (
    <div className={clsx(styles.root, className)}>
      <TextArea
        className={styles.input}
        value={value}
        onChange={onChange}
        placeholder="Type message..."
        onKeyDown={handleKeyDown}
      />
      <div className={styles.control}>
        {/* <button className={styles.controlItem}>
          <img src="/img/icons/chat-smile.svg" alt="icon" />
        </button>
        <button className={styles.controlItem}>
          <img src="/img/icons/chat-link.svg" alt="icon" />
        </button>
        <button className={styles.controlItem}>
          <img src="/img/icons/chat-image.svg" alt="icon" />
        </button> */}

        <button className={styles.controlItem}>
          <FileInput onChange={handleFileLoad}>
            <img src="/img/icons/chat-file.svg" alt="icon" />
          </FileInput>
        </button>
        <button
          className={clsx(styles.controlItem, styles.controlItemSend)}
          onClick={handleSend}
        >
          <img src="/img/icons/chat-send.svg" alt="icon" />
        </button>
      </div>
    </div>
  );
};

export default ControlPanel;
