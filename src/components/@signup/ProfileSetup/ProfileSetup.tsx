import React, { useState } from 'react';
import Modal from '../Modal/Modal';
import BackButton from '../elements/BackButton/BackButton';
import SetupOpensea from './steps/SetupOpensea/SetupOpensea';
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
  const [openOpensea, setOpenOpensea] = useState<boolean>(false);

  const stepComponent = (current: number, element: JSX.Element) => {
    return current === step ? element : null;
  };

  const onPrevStep = () => {
    setStep(Math.max(1, step - 1));
  };

  const onChangeStep = () => {
    if (step === 4) {
      onNextModal?.();
    } else {
      setStep(step + 1);
    }
  };

  return (
    <Modal className="profile-setup">
      <header className="profile-setup__header">
        {step !== 1 && <BackButton onClick={onPrevStep} />}
      </header>
      {stepComponent(
        1,
        <SetupImgName
          onOpenOpensea={() => setOpenOpensea(true)}
          state={state}
          setState={setState}
        />
      )}
      {stepComponent(2, <SetupBiography state={state} setState={setState} />)}
      {stepComponent(3, <SetupSkills state={state} setState={setState} />)}
      {stepComponent(4, <SetupSocials state={state} setState={setState} />)}
      <div className="modal-controls profile-setup__controls">
        <ControlButton title="Skip" onClick={onChangeStep} variant="outline" />
        <ControlButton title="Next" onClick={onChangeStep} />
      </div>
      <SetupOpensea
        active={openOpensea}
        onClose={() => setOpenOpensea(false)}
        state={state}
        setState={setState}
      />
    </Modal>
  );
};

export default ProfileSetup;
