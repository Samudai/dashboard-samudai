import React, { useState } from 'react';
import Popup from '../components/Popup/Popup';
import PopupSubtitle from '../components/PopupSubtitle/PopupSubtitle';
import PopupTitle from '../components/PopupTitle/PopupTitle';
import useInput from 'hooks/useInput';
import Button from 'ui/@buttons/Button/Button';
import DynamicInput from 'ui/@form/DynamicInput/DynamicInput';
import Input from 'ui/@form/Input/Input';
import TextArea from 'ui/@form/TextArea/TextArea';
import styles from './CollaborateRequest.module.scss';

interface CollaborateRequestProps {
  onSubmit?: () => void;
}

const CollaborateRequest: React.FC<CollaborateRequestProps> = ({ onSubmit }) => {
  const [title, setTitle] = useInput('');
  const [guild, setGuild] = useInput('');
  const [text, setText] = useInput<HTMLTextAreaElement>('');
  const [requirements, setRequirements] = useState<string[]>([]);
  const [benefit, setBenefit] = useInput('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  return (
    <Popup className={styles.root}>
      <PopupTitle icon="/img/icons/handshake.png" title="Request to Collaborate" />
      <form className={styles.form} onSubmit={handleSubmit}>
        <Input
          title="Title"
          value={title}
          onChange={setTitle}
          placeholder="Type here..."
        />
        <Input
          title="Guild you wish to collaborate with?"
          value={guild}
          className={styles.margin}
          onChange={setGuild}
          placeholder="Type here..."
        />
        <PopupSubtitle className={styles.subtitle} text="Description" />
        <TextArea
          className={styles.textarea}
          value={text}
          onChange={setText}
          placeholder="Type here..."
          cancelAutoHeight
        />
        <DynamicInput
          title={'Requirements'}
          className={styles.margin}
          values={requirements}
          onChangeValues={setRequirements}
        />
        <Input
          title="How would this benefit us?"
          value={benefit}
          className={styles.margin}
          onChange={setBenefit}
          placeholder="Type here..."
        />
        <Button color="green" className={styles.submitBtn}>
          <span>Save</span>
        </Button>
      </form>
    </Popup>
  );
};

export default CollaborateRequest;
