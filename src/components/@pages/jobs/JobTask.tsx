import React from 'react';
import { DefaultTask } from './utils/generateDefaultTask';
import Input from 'ui/@form/Input/Input';
import TextArea from 'ui/@form/TextArea/TextArea';
import { ISkill } from 'utils/types/User';
import JobSkills from './JobSkills';
import styles from './styles/JobTask.module.scss';

interface JobTaskProps {
  data: DefaultTask;
  onChange: (task: DefaultTask) => void;
}

const JobTask: React.FC<JobTaskProps> = ({ data, onChange }) => {
  return (
    <div className={styles.task}>
      <Input
        title="Title Task"
        className={styles.task_title}
        value={data.title}
        onChange={(e) => onChange({ ...data, title: e.target.value })}
      />
      <h3 className={styles.title}>Description Tasks</h3>
      <TextArea
        className={styles.task_desc}
        value={data.description}
        onChange={(e) => onChange({ ...data, description: e.target.value })}
      />
      <h3 className={styles.title}>Skills Task</h3>
      <JobSkills
        className={styles.task_skills}
        data={data.skills}
        onChange={(skills) => onChange({ ...data, skills })}
      />
    </div>
  );
};

export default JobTask;
