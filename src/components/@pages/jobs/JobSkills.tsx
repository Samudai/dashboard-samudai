import React, { useEffect, useState } from 'react';
import Select from 'react-select';
import clsx from 'clsx';
import colors from 'root/constants/colors';
import { selectStyles } from 'root/constants/selectStyles';
import { useGetSkillListForJobQuery } from 'store/services/jobs/totalJobs';
import useDelayedSearch from 'hooks/useDelayedSearch';
import { SkillHelper } from 'utils/helpers/SkillHelper';
import { ISkill } from 'utils/types/User';
import styles from './styles/JobSkills.module.scss';

interface JobSkillsProps {
  className?: string;
  data: ISkill[];
  onChange: (skills: ISkill[]) => void;
}

const JobSkills: React.FC<JobSkillsProps> = ({ data, onChange, className }) => {
  const [inputVal, setInputVal] = useState('');
  const [list, setList] = useState<ISkill[]>([]);
  const { data: skillList } = useGetSkillListForJobQuery();
  
  const getSkills = useDelayedSearch((value: string) => {
    let search = value.trim().toLowerCase();
    setList(
      list?.filter((skill) => skill.name.toLowerCase().includes(search)) ||
        ([] as ISkill[])
    );
  }, 250);

  useEffect(() => {
    const skillObj = skillList?.data.skills.map((skill, index) => {
      return {
        id: index,
        name: skill,
      };
    });
    console.log(skillObj);
    setList(skillObj as ISkill[]);
  }, [skillList]);

  const handleInputChange = (value: string) => {
    setInputVal(value);
    getSkills(value);
  };

  return (
    <div className={clsx(styles.skills, className)}>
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
            paddingBlock: 16,
          }),
          dropdownIndicator: () => ({ display: 'none' }),
          menu: (base, state) => ({
            ...selectStyles.menu?.(base, state),
            top: 'calc(100% + 12px)',
            backgroundColor: colors.black,
            borderRadius: 15,
            padding: 10,
          }),
          input: (base, state) => ({
            ...selectStyles.input?.(base, state),
            color: colors.green,
          }),
        }}
        // formatOptionLabel={data => (>
        // )}
      />
    </div>
  );
};

export default JobSkills;
