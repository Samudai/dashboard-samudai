import React, { useState } from 'react';
import Modal from '../Modal/Modal';
import { ControlButton, ModalTitle } from '../elements';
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

  const onChangeBiography: ChangeBiographyType = ({ target: { value } }) => {
    setState((prev) => ({ ...prev, biography: value }));
  };

  const onChangeSkills = () => {};

  const onChangeSocials: ChangeSocialsType = (type, value) => {
    setState((prev) => ({ ...prev, [type]: value }));
  };

  return (
    <Modal className="profile-setup">
      <ModalTitle
        icon={require('../icons/setup.png')}
        suptitle={`step ${step}/5`}
        title="Profile Set-up"
      />
      {renderCurrent(
        1,
        <SetupImgName
          state={state}
          setState={setState}
        />
      )}
      {renderCurrent(2, <SetupBiography />)}
      {renderCurrent(3, <SetupSkills />)}
      {renderCurrent(4, <SetupSocials />)}
      <div className="modal-controls profile-setup__controls">
        <ControlButton title="Skip" onClick={onChangeStep} variant="outline" />
        <ControlButton title="Next" onClick={onChangeStep} />
      </div>
    </Modal>
  );
};

export default ProfileSetup;
