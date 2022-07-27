import React from 'react';
import { useState } from 'react';
import { getSkillsByType } from 'data/skills';
import { getSkillsByName } from 'root/data/skills/getters';
import { SignUpStateGetSet } from 'pages/SignUp/types';
import { ModalTitle } from 'components/@signup/elements';
import Highlighter from 'ui/Highlighter/Highlighter';
import Input from 'ui/Search/Input';
import Select from 'ui/Select/Select';
import './SetupSkills.scss';

const SetupSkills: React.FC<SignUpStateGetSet> = ({ state, setState }) => {
  const [value, setValue] = useState<string>('');
  const [activeSelect, setActiveSelect] = useState<boolean>(false);

  const skills = getSkillsByType('skill', state.skills);

  const showSelect = () => {
    setActiveSelect(true);
  };

  const hideSelect = () => {
    setActiveSelect(false);
  };

  const onClickSkill = (name: string) => {
    setState((prev) => ({ ...prev, skills: state.skills.concat([name]) }));
  };

  const onRemoveSkill = (name: string) => {
    const skills = state.skills.filter((skillName) => skillName !== name);
    setState((prev) => ({ ...prev, skills }));
  };

  const onChangeValue = ({
    target: { value },
  }: React.ChangeEvent<HTMLInputElement>) => {
    setValue(value);
  };

  return (
    <React.Fragment>
      <ModalTitle
        icon={require('components/@signup/icons/setup.png')}
        suptitle={`step 3/5`}
        title="Your skills"
      />
      <h3 className="profile-setup__title setup-skills__title-skills">
        Select relevant skills
      </h3>
      <div className="setup-skills__skills-selected">
        <ul className="setup-skills__skills-list">
          {getSkillsByName(state.skills).map((skill) => (
            <li
              className="setup-skills__skills-item"
              onClick={() => onRemoveSkill(skill.name)}
              key={skill.id}
            >
              <div className="setup-skills__skills-icon">
                <img src={skill.icon} alt="icon" />
              </div>
              <p className="setup-skills__skills-name">{skill.name}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="testing">
        <Highlighter search="a" text="Alena Williams" />
      </div>
      <h3 className="profile-setup__title setup-skills__title-input">
        Add new skill
      </h3>
      <div className="profile-setup__input-wrapper">
        <Input
          className="profile-setup__input"
          value={value}
          inputProps={{
            placeholder: 'Input skill',
            onChange: onChangeValue,
            onClick: showSelect,
          }}
        />
        <Select
          className="profile-setup__select"
          active={activeSelect && !!skills.length}
          onClickOut={hideSelect}
          maxShow={3}
        >
          {skills.map((item) => (
            <Select.Item
              className="profile-setup-si"
              key={item.id}
              onClick={() => onClickSkill(item.name)}
            >
              <div className="profile-setup-si__icon">
                <img src={item.icon} alt="icon" />
              </div>
              <p className="profile-setup-si__name">{item.name}</p>
            </Select.Item>
          ))}
        </Select>
      </div>
    </React.Fragment>
  );
};

export default SetupSkills;
