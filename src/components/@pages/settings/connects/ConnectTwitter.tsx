import React, { useRef, useState } from 'react';
import useInput from 'hooks/useInput';
import PopupTitle from 'components/@popups/components/PopupTitle/PopupTitle';
import Button from 'ui/@buttons/Button/Button';
import Input from 'ui/@form/Input/Input';
import TextArea from 'ui/@form/TextArea/TextArea';
import CopyIcon from 'ui/SVG/CopyIcon';
import { Twitter } from 'ui/SVG/socials';
import styles from './styles/ConnectTwitter.module.scss';

interface ConnectTwitterProps {
  onCloseModal?: () => void;
}

const ConnectTwitter: React.FC<ConnectTwitterProps> = ({ onCloseModal }) => {
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const [value, setValue] = useState<string>(
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.'
  );

  const [userName, setUserName] = useInput('');

  const handleCopyToClipboard = () => {
    const input = inputRef.current;
    if (input) {
      input.select();
      input.setSelectionRange(0, value.length);
      navigator.clipboard.writeText(input.value);
    }
  };

  return (
    <React.Fragment>
      <PopupTitle
        icon={
          <div className={styles.icon}>
            <Twitter />
          </div>
        }
        title="Connecting Twitter"
      />
      <p className={styles.subtitle}>Enter Twitter Username</p>
      <div
        style={{
          display: 'flex',
          margin: '20px 0',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <div style={{ maxWidth: '40%', marginRight: '20px' }}>
          <Input
            placeholder="@twitter_user_name"
            title=""
            className={styles.input}
            value={userName}
            onChange={setUserName}
          />
        </div>
        <Button color="green">
          <span>Connect</span>
        </Button>
      </div>
      {false && (
        <>
          <p className={styles.subtitle}>
            Copy and Post this message on Twitter for verification
          </p>
          <TextArea
            className={styles.textarea}
            ref={inputRef}
            value={value}
            onChange={() => null}
          />
          <button className={styles.copyBtn} onClick={handleCopyToClipboard}>
            <CopyIcon />
            <span>Copy Text</span>
          </button>
          <Button className={styles.connectBtn} color="green">
            <span>Verify</span>
          </Button>
        </>
      )}
    </React.Fragment>
  );
};

export default ConnectTwitter;
