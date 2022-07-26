import { ModalTitle } from 'components/@signup/elements';
import { SignUpStateGetSet } from 'pages/SignUp/types';
import React from 'react';
import './SetupSkills.scss';

const SetupSkills: React.FC<SignUpStateGetSet> = ({
  state,
  setState
}) => {
  
  return (
    <React.Fragment>
      <ModalTitle
        icon={require('components/@signup/icons/setup.png')}
        suptitle={`step 3/5`}
        title="Your skills"
      />
    </React.Fragment>
  );
};

export default SetupSkills;
