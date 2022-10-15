import styles from './styles/ProjectFolder.module.scss';
import FolderIcon from "ui/SVG/FolderIcon";
import SettingsDropdown from "ui/SettingsDropdown/SettingsDropdown";
import DocumentIcon from "ui/SVG/DocumentIcon";

interface ProjectFolderProps {
  name: string;
  files: number;
}

const ProjectFolder: React.FC<ProjectFolderProps> = ({ name, files }) => {
  return (
    <div className={styles.root}>
      <div className={styles.head}>
        <FolderIcon className={styles.folder} />
        <SettingsDropdown className={styles.settings}>
          <SettingsDropdown.Item>Item 1</SettingsDropdown.Item>
          <SettingsDropdown.Item>Item 2</SettingsDropdown.Item>
          <SettingsDropdown.Item>Item 3</SettingsDropdown.Item>
        </SettingsDropdown>
      </div>
      <p className={styles.name}>{name}</p>
      <div className={styles.files}>
        <DocumentIcon />
        <p>{files} Files</p>
      </div>
    </div>
  );
}

export default ProjectFolder;