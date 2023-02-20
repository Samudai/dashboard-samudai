import React, { useState } from 'react';
import clsx from 'clsx';
import Popup from 'components/@popups/components/Popup/Popup';
import Button from 'ui/@buttons/Button/Button';
import Input from 'ui/@form/Input/Input';
import ArchiveIcon from 'ui/SVG/ArchiveIcon';
import JobsBoardIcon from 'ui/SVG/sidebar/JobsBoardIcon';
import { OpportunityResponse } from 'utils/types/Jobs';
import styles from '../styles/job-apply.module.scss';

interface JobApplyProps {
  data: OpportunityResponse;
  isSaved: boolean;
  onSave: () => void;
  onSubmit: () => void;
}

const JobApply: React.FC<JobApplyProps> = ({ data, isSaved, onSubmit, onSave }) => {
  const [questions, setQuestions] = useState(
    data?.questions?.map((question) => ({
      id: Object.keys(question)[0],
      question: Object.values(question)[0],
      answer: '',
    }))
  );

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit();
  };

  const handleChangeAnswer = (id: string) => {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setQuestions(
        questions?.map((question) =>
          question.id === id ? { ...question, answer: e.target.value } : question
        )
      );
    };
  };

  return (
    <Popup className={styles.apply}>
      <h3 className={styles.apply_title}>Apply Now</h3>
      <form className={styles.apply_form} onSubmit={handleSubmit}>
        {questions?.map((question) => (
          <Input
            title={question.question}
            className={styles.apply_input}
            onChange={handleChangeAnswer(question.id)}
            key={question.id}
          />
        ))}
        <div className={styles.apply_footer}>
          <button
            className={clsx(styles.apply_saveBtn, isSaved && styles.apply_saveBtnSaved)}
            type="button"
            onClick={onSave}
          >
            <ArchiveIcon />
            <span>Save for later</span>
          </button>
          <Button color="green" className={styles.apply_applyBtn} type="submit">
            <JobsBoardIcon />
            <span>Apply</span>
          </Button>
        </div>
      </form>
    </Popup>
  );
};

export default JobApply;
