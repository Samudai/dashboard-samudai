import clsx from 'clsx';
import { cutText } from 'utils/format';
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
      <div className={styles.imageContainer} data-role="container">
        {isImage && <img src={url} alt="img" className="img-cover" />}
        {!isImage && (
          <p className={styles.imageText} data-role="text">
            <span>.{fileExt}</span>
          </p>
        )}
      </div>
      <p className={styles.imageName} data-role="name">
        {cutText(fileName, 13)}
        <strong>.{fileExt}</strong>
      </p>
    </div>
  );
};

export default File;
