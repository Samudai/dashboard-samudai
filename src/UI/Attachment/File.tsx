import clsx from 'clsx';
import { FileHelper } from 'utils/helpers/FileHelper';
import { openUrl } from 'utils/linkOpen';
import styles from './styles/File.module.scss';

interface FileProps {
  className?: string;
  name: string;
  url: string;
  size: string;
  download?: boolean;
}

const File: React.FC<FileProps> = ({ name, size, url, className, download = true }) => {
  return (
    <a href={openUrl(url)} className={clsx(styles.root, className)} download={download}>
      <div className={styles.icon}>
        <img src={FileHelper.getIcon(name)} alt="file" />
      </div>
      <div className={styles.info} data-role="info">
        <h4 className={styles.name} data-role="name">
          {FileHelper.getName(name)}
        </h4>
        <p className={styles.size} data-role="size">
          {size}
        </p>
      </div>
    </a>
  );
};

export default File;
