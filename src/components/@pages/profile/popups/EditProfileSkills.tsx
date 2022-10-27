import { useState } from 'react';
import Select from 'react-select';
import clsx from 'clsx';
import colors from 'root/constants/colors';
import { selectStyles } from 'root/constants/selectStyles';
import useDelayedSearch from 'hooks/useDelayedSearch';
import CloseButton from 'ui/@buttons/Close/Close';
import UserSkill from 'ui/UserSkill/UserSkill';
import { SkillHelper } from 'utils/helpers/SkillHelper';
import { ISkill } from 'utils/types/User';
import styles from '../styles/EditProfileSkills.module.scss';

interface EditProfileSkillsProps {
  className?: string;
  skills: ISkill[];
  onAddSkill: (skill: ISkill) => void;
  onRemoveSkill: (skill: ISkill) => void;
}

const EditProfileSkills: React.FC<EditProfileSkillsProps> = ({
  className,
  skills,
  onAddSkill,
  onRemoveSkill,
}) => {
  const [inputValue, setInputvalue] = useState('');
  const [list, setList] = useState<ISkill[]>([]);

  const getSkills = useDelayedSearch((value: string) => {
    let search = value.trim().toLowerCase();
    if (search !== '') {
      const skills = SkillHelper.getDafault().filter((skill) =>
        skill.name.toLowerCase().includes(search)
      );
      setList([SkillHelper.create(search, false), ...skills]);
    } else {
      setList([]);
    }
  }, 250);

  const handleChange = (value: string) => {
    setInputvalue(value);
    getSkills(value);
  };

  return (
    <div className={clsx(styles.root, className)}>
      <h3 className={styles.title}>Add new skill</h3>
      <Select
        value={null}
        placeholder="Input skill"
        inputValue={inputValue}
        onInputChange={handleChange}
        options={list.map((item) => ({ ...item, value: item.name }))}
        onChange={(skill) => onAddSkill(skill as ISkill)}
        formatOptionLabel={(data: ISkill) => (
          <UserSkill skill={data.name} className={styles.option} />
        )}
        className={styles.input}
        styles={{
          ...selectStyles,
          input: (base, state) => ({
            ...selectStyles.input?.(base, state),
            color: colors.white,
          }),
          dropdownIndicator: () => ({ display: 'none' }),
        }}
      />
      <h3 className={clsx(styles.title, styles.titleSkill)}>Your skills</h3>
      <ul className={styles.skills}>
        {skills.map((skill) => (
          <li className={styles.skillItem} key={skill.name}>
            <UserSkill skill={skill.name} onRemove={() => onRemoveSkill(skill)} />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default EditProfileSkills;
