import { ModalTitle } from 'components/@signup/elements';
import { SignUpStateGetSet } from 'pages/SignUp/types';
import React from 'react';
import Input from 'ui/Search/Input';
import Socials from 'ui/SVG/socials';
import './SetupSocials.scss';
import SetupSocialsItem from './SetupSocialsItem';

const SetupSocials: React.FC<SignUpStateGetSet> = ({
  state,
  setState
}) => {
  const onChangeInput = (name: string) => {
    return (e: React.ChangeEvent<HTMLInputElement>) => {
      setState((prev) => ({ ...prev, [name]: e.target.value }));
    }
  }

  return (
    <React.Fragment>
      <ModalTitle
        icon={require('components/@signup/icons/setup.png')}
        suptitle={`step 4/5`}
        title="Add Portfolio Links"
      />
      <div className="setup-socials">
          <SetupSocialsItem 
            modifier="--twitter"
            icon={<Socials.Twitter />}
            value={state.twitter}
            onChange={onChangeInput("twitter")}
          />
          <SetupSocialsItem 
            modifier="--behance"
            icon={<Socials.Behance />}
            value={state.behance}
            onChange={onChangeInput("behance")}
          />
          <SetupSocialsItem 
            modifier="--dribbble"
            icon={<Socials.Dribbble />}
            value={state.dribbble}
            onChange={onChangeInput("dribbble")}
          />
          <SetupSocialsItem 
            modifier="--mirror"
            icon={<Socials.Mirror />}
            value={state.mirror}
            onChange={onChangeInput("mirror")}
          />
      </div>
    </React.Fragment>
  );
};

export default SetupSocials;
