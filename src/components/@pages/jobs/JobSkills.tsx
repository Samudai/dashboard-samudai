import clsx from 'clsx';
import React, { useState } from 'react';
import { ISkill } from 'utils/types/User';
import styles from './styles/JobSkills.module.scss';
import Select from 'react-select';
import { selectStyles } from 'root/constants/selectStyles';
import colors from 'root/constants/colors';
import useDelayedSearch from 'hooks/useDelayedSearch';
import { SkillHelper } from 'utils/helpers/SkillHelper';

interface JobSkillsProps {
  className?: string;
  data: ISkill[];
  onChange: (skills: ISkill[]) => void;
}

const JobSkills: React.FC<JobSkillsProps> = ({ data, onChange, className }) => {
  const [inputVal, setInputVal] = useState('');
  const [list, setList] = useState<ISkill[]>([]);

  const getSkills = useDelayedSearch((value: string) => {
    let search = value.trim().toLowerCase();
    setList(
      SkillHelper.getDafault().filter((skill) =>
        skill.name.toLowerCase().includes(search)
      )
    );
  }, 250);

  const handleInputChange = (value: string) => {
    setInputVal(value);
    getSkills(value);
  };

  return <div className={clsx(styles.skills, className)}>
    <Select 
      classNamePrefix="rs"
      inputValue={inputVal}
      onInputChange={handleInputChange}
      options={list}
      styles={{
        ...selectStyles,
        control: (base, state) => ({
          ...selectStyles.control?.(base, state),
          backgroundColor: colors.black,
          minHeight: 131,
          alignItems: 'flex-start',
          paddingBlock: 16
        }),
        dropdownIndicator: () => ({ display: "none" }),
        menu: (base, state) => ({
          ...selectStyles.menu?.(base, state),
          top: "calc(100% + 12px)",
          backgroundColor: colors.black,
          borderRadius: 15,
          padding: 10
        }),
        input: (base, state) => ({
          ...selectStyles.input?.(base, state),
          color: colors.green
        })
      }}
      // formatOptionLabel={data => (>
      // )}
    />
  </div>;
};

export default JobSkills;
