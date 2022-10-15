import React from 'react';
import dayjs from 'dayjs';
import Checkbox from 'ui/@form/Checkbox/Checkbox';
import { File } from 'ui/Attachment';
import DownloadIcon from 'ui/SVG/DownloadIcon';
import TrashIcon from 'ui/SVG/TrashIcon';
import styles from './styles/ProjectAttachmentsItem.module.scss';

interface ProjectAttachmentsItemProps {
  name: string;
  size?: string;
  url?: string;
  createdAt?: string;
}

const ProjectAttachmentsItem: React.FC<ProjectAttachmentsItemProps> = ({
  name,
  size = '0KB',
  url = '/unknown',
  createdAt,
}) => {
  return (
    <li className={styles.attch}>
      <div className={styles.checkboxCol}>
        <Checkbox active={false} className={styles.checkbox} />
      </div>
      <div className={styles.fileCol}>
        <File name={name} url={url} size={size} className={styles.file} />
      </div>
      <div className={styles.sizeCol}>
        <div className={styles.text}>{size}</div>
      </div>
      <div className={styles.dateCol}>
        <div className={styles.text}>
          {dayjs(createdAt).format('DD MMM YYYY, h:mm A')}
        </div>
      </div>
      <div className={styles.controlsCol}>
        <div className={styles.controls}>
          <button className={styles.downloadBtn}>
            <DownloadIcon />
          </button>
          <button className={styles.removeBtn}>
            <TrashIcon />
          </button>
        </div>
      </div>
    </li>
  );
};

export default ProjectAttachmentsItem;
