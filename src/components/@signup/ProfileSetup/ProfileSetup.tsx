import React, { useState } from 'react';
import Modal from '../Modal/Modal';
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
  onChangeModal,
}) => {
  const [step, setStep] = useState<number>(1);

  const isLastStep = step === 4;

  const renderCurrent = (current: number, element: JSX.Element) => {
    return current === step ? element : null;
  };

  const onChangeStep = () => {
    if (isLastStep) {
      onChangeModal?.();
    } else {
      setStep(step + 1);
    }
  };

  return (
    <Modal className="profile-setup">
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
