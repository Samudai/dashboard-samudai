import React from 'react';
import SetupSkillsInput from './elements/SetupSkillsInput';
import SetupSkillsSelected from './elements/SetupSkillsSelected';
import { SignUpStateGetSet } from 'pages/SignUp/types';
import { ModalTitle } from 'components/@signup/elements';
import './SetupSkills.scss';

const SetupSkills: React.FC<SignUpStateGetSet> = ({ state, setState }) => {
  const onAddSkill = (name: string) => {
    setState((prev) => ({ ...prev, skills: state.skills.concat([name]) }));
  };

  const onRemoveSkill = (name: string) => {
    const skills = state.skills.filter((skillName) => skillName !== name);
    setState((prev) => ({ ...prev, skills }));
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

      <SetupSkillsSelected
        skills={state.skills}
        onRemoveSkill={onRemoveSkill}
      />

      <h3 className="profile-setup__title setup-skills__title-input">
        Add new skill
      </h3>

      <SetupSkillsInput
        selectedSkills={state.skills}
        onAddSkill={onAddSkill}
      />
    </React.Fragment>
  );
};

export default SetupSkills;
