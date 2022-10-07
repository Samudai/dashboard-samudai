import React, { useState } from 'react';
import useInput from 'hooks/useInput';
import Popup from 'components/@popups/components/Popup/Popup';
import PopupTitle from 'components/@popups/components/PopupTitle/PopupTitle';
import Button from 'ui/@buttons/Button/Button';
import FileInput from 'ui/@form/FileInput/FileInput';
import Input from 'ui/@form/Input/Input';
import { File } from 'ui/Attachment';
import AttachmentIcon from 'ui/SVG/AttachmentIcon';
import FolderIcon from 'ui/SVG/FolderIcon';
import UploadIcon from 'ui/SVG/UploadIcon';
import styles from './styles/AddNewFolder.module.scss';

interface AddNewFolderProps {
  onClose?: () => void;
}

const AddNewFolder: React.FC<AddNewFolderProps> = ({ onClose }) => {
  const [folderName, setFolderName] = useInput('');
  const [attachments, setAttachments] = useState<File[]>([]);

  const handleAddFile = (file: File) => {
    setAttachments([...attachments, file]);
  };

  return (
    <Popup className={styles.root} onClose={onClose}>
      {/* prettier-ignore */}
      <PopupTitle
        icon={<FolderIcon />}
        title={<>Add <strong>New</strong> Folder</>}
      />
      <Input
        title="Folder name"
        value={folderName}
        onChange={setFolderName}
        className={styles.input}
      />
      <div className={styles.attachments}>
        <div className={styles.attachmentsHead}>
          <h3 className={styles.attachmentsTitle}>
            <AttachmentIcon />
            <span>Attachments</span>
            {attachments.length > 0 && <strong>{attachments.length}</strong>}
          </h3>
          <FileInput className={styles.attachmentsBtn} onChange={handleAddFile}>
            <UploadIcon />
            <span>Upload Files</span>
          </FileInput>
        </div>
        <ul className={styles.attachmentsList}>
          {attachments.map((file) => (
            <li className={styles.attachmentsItem}>
              <File name={file.name} url={file.name} size={(file.size / 1000).toString() + ' KB'} />
            </li>
          ))}
        </ul>
      </div>
      <Button color="green" className={styles.createBtn}>
        <span>Create</span>
      </Button>
    </Popup>
  );
};

export default AddNewFolder;
