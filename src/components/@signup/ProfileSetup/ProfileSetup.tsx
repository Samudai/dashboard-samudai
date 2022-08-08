import React, { useState } from 'react';
import Modal from '../Modal/Modal';
import BackButton from '../elements/BackButton/BackButton';
import SetupOpensea from './steps/SetupOpensea/SetupOpensea';
import { ControlButton, ModalTitle } from '../elements';
import { ProfileSetupProps } from '../types';
import {
  SetupBiography,
  SetupImgName,
  SetupSkills,
  SetupSocials,
} from './steps';
import './ProfileSetup.scss';

const step_titles = ['Profile Set-up', 'Write a short bio', 'Your skills', 'Add Portfolio Links'];

const ProfileSetup: React.FC<ProfileSetupProps> = ({
  state,
  setState,
  onNextModal,
}) => {
  const [step, setStep] = useState<number>(1);
  const [openOpensea, setOpenOpensea] = useState<boolean>(false);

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
      <ModalTitle
        icon='/img/icons/setup.png'
        suptitle={`step 1/5`}
        title={step_titles[step - 1]}
      />
      {step === 1 && (
        <SetupImgName
          onOpenOpensea={() => setOpenOpensea(true)}
          state={state}
          setState={setState}
        />
      )}
      {step === 2 && (
        <SetupBiography 
          state={state} 
          setState={setState}
        />
      )}
      {step === 3 && (
        <SetupSkills 
          state={state} 
          setState={setState}
        />
      )}
      {step === 4 && (
        <SetupSocials 
          state={state} 
          setState={setState}
        />
      )}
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
