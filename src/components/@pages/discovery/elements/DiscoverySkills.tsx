import React, { useState } from 'react';
import { ISkill } from 'utils/types/User';
import useDelayedSearch from 'hooks/useDelayedSearch';
import usePopup from 'hooks/usePopup';
import defaultSkills from 'root/data/skills/data';
import Input from 'ui/@form/Input/Input';
import Select from 'ui/@form/Select/Select';
import UserSkill from 'ui/UserSkill/UserSkill';
import { SkillHelper } from 'utils/helpers/SkillHelper';
import styles from '../styles/DiscoverySkills.module.scss';

interface DiscoverySkillsProps {
  skills: ISkill[];
  toggleSkill: (skill: ISkill) => void;
}

const DiscoverySkills: React.FC<DiscoverySkillsProps> = ({ skills, toggleSkill }) => {
  const select = usePopup();
  const [value, setValue] = useState('');
  const [list, setList] = useState<ISkill[]>([]);

  const getSkills = useDelayedSearch((value: string) => {
    let search = value.trim().toLowerCase();
    setList(
      SkillHelper.getDafault().filter((skill) =>
        skill.name.toLowerCase().includes(search)
      )
    );
  }, 250);

  const handleChange = ({ target: { value } }: React.ChangeEvent<HTMLInputElement>) => {
    setValue(value);
    getSkills(value);
  };

  return (
    <div className={styles.root}>
      <Input
        placeholder="Input skill"
        className={styles.input}
        value={value}
        onClick={select.open}
        onChange={handleChange}
      />
      {list.length > 0 && (
        <Select.List
          className={styles.select}
          active={select.active}
          onClickOutside={select.close}
          maxShow={3}
        >
          {list.map((skill) => (
            <Select.Item
              className={styles.selectItem}
              data-active={!!skills.find((s) => s.id === skill.id)}
              onClick={toggleSkill.bind(null, skill)}
              key={skill.id}
            >
              {/* <UserSkill skill={skill} className={styles.userSkill} /> */}
            </Select.Item>
          ))}
        </Select.List>
      )}
    </div>
  );
};

export default DiscoverySkills;
