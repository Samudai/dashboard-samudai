import { FileAPI } from 'root/api/FileAPI';
import styles from './File.module.scss';

interface FileProps {
  name: string;
  url: string;
}

const File: React.FC<FileProps> = ({ name, url }) => {
  const fileName = FileAPI.getOnlyFileName(name);
  const fileExt = FileAPI.getFileExt(name);

  return (
    <div className={styles.root}>
      <div className={styles.imageContainer}>
        <img src={url} alt="img" className="img-cover" />
      </div>
      <p className={styles.imageName}>
        {fileName}<strong>.{fileExt}</strong>
      </p>
    </div>
  );
};

export default File;
