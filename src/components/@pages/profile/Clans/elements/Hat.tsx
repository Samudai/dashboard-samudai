import { IClanInfo } from 'root/@types/Clan';
import SettingsDropdown from 'ui/SettingsDropdown/SettingsDropdown';
import MessageIcon from 'ui/SVG/MessageIcon';
import styles from '../styles/Hat.module.scss';

interface HatProps {
  clan: IClanInfo;
}

const Hat: React.FC<HatProps> = ({ clan }) => {
  return (
    <div className={styles.root}>
      <div className={styles.left}>
        <div className={styles.img}>
          <img src={clan.logo} alt="logo" className="img-cover" />
        </div>
        <div className={styles.info}>
          <h3 className={styles.name}>{clan.name}</h3>
          <p className={styles.members}>{clan.members?.length} members</p>
        </div>
      </div>
      <div className={styles.right}>
        <button className={styles.chatBtn}>
          <MessageIcon />
          <span>Go To Chat</span>
        </button>
        <SettingsDropdown className={styles.settings}>
          <SettingsDropdown.Item>Item 1</SettingsDropdown.Item>
          <SettingsDropdown.Item>Item 2</SettingsDropdown.Item>
          <SettingsDropdown.Item>Item 3</SettingsDropdown.Item>
        </SettingsDropdown>
      </div>
    </div>
  );
};

export default Hat;
