import { useState } from 'react';
import FormMembers from '../elements/FormMembers';
import { IUser } from 'root/@types/Project';
import useInput from 'hooks/useInput';
import Popup from 'components/@popups/components/Popup/Popup';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import { PopupShowProps } from 'components/@popups/types';
import Button from 'ui/Button/Button';
import CopyInput from 'ui/CopyInput/CopyInput';
import Members from 'ui/Members/Members';
import MarkIcon from 'ui/SVG/MarkIcon';
import Input from 'ui/Search/Input';
import { logos } from './logo';
import rootStyles from '../styles/AddMembers.module.scss';
import styles from '../styles/ClanSetup.module.scss';

enum Tabs {
  Form,
  Complete,
}

interface ClanSetupProps {
  onClose: () => void;
}

const ClanSetup: React.FC<ClanSetupProps> = ({ onClose }) => {
  const [name, setName] = useInput('');
  const [members, setMembers] = useState<IUser[]>([]);
  const [activeTab, setActiveTab] = useState<Tabs>(Tabs.Form);

  const handleToggleMember = (member: IUser) => {
    if (members.find((m) => m.id === member.id)) {
      setMembers(members.filter((m) => m.id !== member.id));
    } else {
      setMembers([...members, member]);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setActiveTab(Tabs.Complete);
  };

  const handleComplete = () => {
    onClose();
  };

  return (
      <Popup className={styles.popup}>
        <div className={rootStyles.head}>
          <Members users={logos} className={rootStyles.headMembers} hideMore max={4} />
          <h3 className={rootStyles.headTitle}>Сontributor Clan Set Up</h3>
        </div>
        {activeTab === Tabs.Form && (
          <form className={styles.form} onSubmit={handleSubmit}>
            <Input
              title="Name"
              className={styles.input}
              value={name}
              inputProps={{
                placeholder: 'Name...',
                onChange: setName,
              }}
            />
            <FormMembers members={members} onToggleMember={handleToggleMember} />
            <Button type="submit" color="green" className={styles.createBtn}>
              <span>Create Clan</span>
            </Button>
          </form>
        )}
        {activeTab === Tabs.Complete && (
          <div className={styles.complete}>
            <div className={styles.completeMark}>
              <MarkIcon />
            </div>
            <p className={styles.completeThanks}>
              <span>Thank you!</span>
              <span>Clan created, copy invite link</span>
            </p>
            <CopyInput className={styles.completeCopy} link="https://www.google.com" />
            <Button color="green" className={styles.completeBtn} onClick={handleComplete}>
              <span>Complete</span>
            </Button>
          </div>
        )}
      </Popup>
  );
};

export default ClanSetup;
