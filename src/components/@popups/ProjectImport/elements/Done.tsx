import { useState } from 'react';
import { clsx } from 'clsx';
import useInput from 'hooks/useInput';
import Button from 'ui/@buttons/Button/Button';
import Input from 'ui/@form/Input/Input';
import { Steps, progressList } from '../utils';
import styles from '../styles/Done.module.scss';
import PopupSubtitle from 'components/@popups/components/PopupSubtitle/PopupSubtitle';
import Select from 'ui/@form/Select/Select';
import FormSelect from './FormSelect';

interface DoneProps {
  setStep: (step: Steps) => void;
}

const departments = ['Department1', 'Department2', 'Department3', 'Department4'];

const Done: React.FC<DoneProps> = ({ setStep }) => {
  const [name, setName] = useInput('');
  const [status, setStatus] = useState(progressList[0]);
  const [department, setDepartment] = useState(departments[0]);

  return (
    <div className={styles.root}>
      <Input
        title="Project Name"
        value={name}
        className={styles.input}
        inputProps={{
          placeholder: 'Type name',
          onChange: setName,
        }}
      />
      <PopupSubtitle text="Department" className={styles.subtitle} />
      <FormSelect 
        active={department}
        items={departments.filter(d => d !== department)}
        onClick={(item) => setDepartment(item)}
      />
      <PopupSubtitle text="Incoming Status" className={styles.subtitle} />
      <FormSelect 
        active={status}
        items={progressList.filter(s => s !== status)}
        onClick={(item) => setStatus(item)}
        rounded
      />
      <div className={styles.controls}>
        <Button
          color="orange" // remove
          className={clsx(styles.btn, styles.btnCancel)}
          onClick={() => setStep(Steps.CHOOSE)}
        >
          <span>Cancel</span>
        </Button>
        <Button
          color="orange"
          className={clsx(styles.btn, styles.btnAdd)}
          onClick={() => setStep(Steps.DONE)}
        >
          <span>Add project</span>
        </Button>
      </div>
    </div>
  );
};

export default Done;
