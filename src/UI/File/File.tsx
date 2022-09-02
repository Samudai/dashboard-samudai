import clsx from 'clsx';
import { formatOverflowText } from 'utils/format';
import { FileHelper } from 'utils/helpers/FileHelper';
import styles from './File.module.scss';

interface FileProps {
  className?: string;
  name: string;
  url: string;
}

const File: React.FC<FileProps> = ({ name, url, className }) => {
  const fileName = FileHelper.getOnlyFileName(name);
  const fileExt = FileHelper.getFileExt(name);
  const isImage = fileExt && FileHelper.extensions.image.includes(fileExt);

  return (
    <div className={clsx(styles.root, className)}>
      <div className={styles.imageContainer}>
        {isImage && <img src={url} alt="img" className="img-cover" />}
        {!isImage && (
          <p className={styles.imageText}>
            <span>.{fileExt}</span>
          </p>
        )}
      </div>
      <p className={styles.imageName}>
        {formatOverflowText(fileName, 13)}
        <strong>.{fileExt}</strong>
      </p>
    </div>
  );
};

export default File;
