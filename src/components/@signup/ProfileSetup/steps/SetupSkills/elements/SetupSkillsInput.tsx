import React, { useEffect, useState } from 'react';
import { sameSkill } from '../utils/sameSkill';
import { createCustomSkill, getSkillsByType } from 'root/data/skills/getters';
import { SkillData } from 'root/data/skills/types';
import useDelayedSearch from 'hooks/useDelayedSearch';
import Input from 'ui/Search/Input';
import Select from 'ui/Select/Select';
import UserSkill from 'ui/SkillIcon/UserSkill';

interface SetupSkillsInputType {
  selectedSkills: string[];
  onAddSkill: (name: string) => void;
}
const SetupSkillsInput: React.FC<SetupSkillsInputType> = ({
  selectedSkills,
  onAddSkill,
}) => {
  const [activeSelect, setActiveSelect] = useState<boolean>(false);
  const [value, setValue] = useState<string>('');
  const delaySearch = useDelayedSearch(getSimilarSkills, 200);
  const [skills, setSkills] = useState<SkillData[]>(getSkillsByType("skill"));

  function getSimilarSkills(value: string) {
    setSkills(
      getSkillsByType('skill', selectedSkills).filter(({ name }) =>
        name.toLowerCase().includes(value.toLowerCase())
      )
    );
  }

  const onChangeValue = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;
    setValue(value);
    if (value.length > 0 && !activeSelect) {
      setActiveSelect(true);
    }
  };

  const onShowSelect = () => {
    if (skills.length > 0) {
      setActiveSelect(true);
    }
  };

  const onHideSelect = () => {
    setActiveSelect(false);
  };

  const onClickSkill = (name: string) => {
    onAddSkill(name.trim());
    setActiveSelect(false);
    setValue('');
  };

  useEffect(() => {
    if (skills.length < 1 && value.trim().length === 0) {
      setActiveSelect(false);
    }
  }, [skills]);

  useEffect(() => {
    delaySearch(value);
  }, [selectedSkills, value])

  return (
    <div className="profile-setup__input-wrapper">
      <Input
        className="profile-setup__input"
        value={value}
        inputProps={{
          placeholder: 'Input skill',
          onChange: onChangeValue,
          onClick: onShowSelect,
        }}
      />
      <Select
        className="profile-setup__select"
        active={activeSelect}
        onClickOut={onHideSelect}
        maxShow={3}
      >
        {value.trim() && !sameSkill(value) ? (
          <Select.Item
            className="profile-setup-si"
            onClick={() => onClickSkill(value)}
          >
            <UserSkill
              skill={createCustomSkill(value)}
              placeholder={'(custom)'}
              className="profile-setup-si__skill"
            />
          </Select.Item>
        ) : null}
        {skills.map((item) => (
          <Select.Item
            className="profile-setup-si"
            key={item.name}
            onClick={() => onClickSkill(item.name)}
          >
            <UserSkill skill={item} className="profile-setup-si__skill" />
          </Select.Item>
        ))}
      </Select>
    </div>
  );
};

export default SetupSkillsInput;
