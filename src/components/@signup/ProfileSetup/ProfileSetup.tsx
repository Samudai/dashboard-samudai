import React, { useState } from 'react';
import Modal from '../Modal/Modal';
import BackButton from '../elements/BackButton/BackButton';
import { ControlButton } from '../elements';
import {
  ChangeBiographyType,
  ChangeImageType,
  ChangeNameType,
  ChangeSocialsType,
  ProfileSetupProps,
} from '../types';
import {
  SetupBiography,
  SetupImgName,
  SetupSkills,
  SetupSocials,
} from './steps';
import './ProfileSetup.scss';

const ProfileSetup: React.FC<ProfileSetupProps> = ({
  state,
  setState,
  onNextModal,
}) => {
  const [step, setStep] = useState<number>(1);

  const renderCurrent = (current: number, element: JSX.Element) => {
    return current === step ? element : null;
  };

  const onPrevStep = () => {
    setStep(Math.max(1, step - 1));
  };

  const onChangeStep = () => {
    if (step === 4) { onNextModal?.(); } 
    else { setStep(step + 1); }
  };

  return (
    <Modal className="profile-setup">
      <header className="profile-setup__header">
        {step !== 1 && <BackButton onClick={onPrevStep} />}
      </header>
      {renderCurrent(1, <SetupImgName state={state} setState={setState} />)}
      {renderCurrent(2, <SetupBiography state={state} setState={setState} />)}
      {renderCurrent(3, <SetupSkills state={state} setState={setState} />)}
      {renderCurrent(4, <SetupSocials state={state} setState={setState} />)}
      <div className="modal-controls profile-setup__controls">
        <ControlButton title="Skip" onClick={onChangeStep} variant="outline" />
        <ControlButton title="Next" onClick={onChangeStep} />
      </div>
    </Modal>
  );
};

export default ProfileSetup;
