import React, { useEffect, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import Modal from '../Modal/Modal';
import BackButton from '../elements/BackButton/BackButton';
import SetupOpensea from './steps/SetupOpensea/SetupOpensea';
import { changeProfilePicture, selectProfilePicture } from 'store/features/common/slice';
import {
  useCreateDepartmentMutation,
  useLazyCheckUserNameQuery,
  useOnboardingUpdateAdminMutation,
  useOnboardingUpdateMutation,
} from 'store/services/Login/login';
import { onboardingUpdateRequest } from 'store/services/Login/model';
import { useTypedDispatch } from 'hooks/useStore';
import { useTypedSelector } from 'hooks/useStore';
import { ControlButton, ModalTitle } from '../elements';
import { ProfileSetupProps } from '../types';
import { SetupBiography, SetupImgName, SetupSkills, SetupSocials } from './steps';
import './ProfileSetup.scss';

const step_titles2 = ['Profile Set-up', 'Your Departments'];
const step_titles1 = ['Profile Set-up', 'Add Portfolio Links'];

const ProfileSetup: React.FC<ProfileSetupProps> = ({ state, setState, onNextModal }) => {
  const dispatch = useTypedDispatch();
  const navigate = useNavigate();
  const [step, setStep] = useState<number>(1);
  const [openOpensea, setOpenOpensea] = useState<boolean>(false);
  const [onboardingUpdate] = useOnboardingUpdateMutation();
  const [adminOboarded] = useOnboardingUpdateAdminMutation();
  const [checkUserName] = useLazyCheckUserNameQuery();
  const [createDepartment] = useCreateDepartmentMutation();

  const profile_picture = useTypedSelector(selectProfilePicture);
  console.log('ProfileSetup -> profile_picture', profile_picture);
  const localData = localStorage.getItem('signUp');
  const parsedData = JSON.parse(localData!);
  const account_type = parsedData.account_type;

  const onPrevStep = () => {
    setStep(Math.max(1, step - 1));
  };

  const onChangeStep = () => {
    // if (account_type === 'admin') {
    //   setState({ ...state, account_type: 'admin' });
    //   const localData = localStorage.getItem('signUp');
    //   const parsedData = JSON.parse(localData!);
    //   const member_id = parsedData.member_id;
    //   const account_type = parsedData.account_type;
    //   const discord = parsedData.discord;
    //   const twitterSocial = !!state.twitter
    //     ? {
    //         member_id: member_id,
    //         type: 'twitter',
    //         url: state.twitter,
    //       }
    //     : null;
    //   const dribbleSocial = !!state.dribbble
    //     ? {
    //         member_id: member_id,
    //         type: 'dribbble',
    //         url: state.dribbble,
    //       }
    //     : null;
    //   const behanceSocial = !!state.behance
    //     ? {
    //         member_id: member_id,
    //         type: 'behance',
    //         url: state.behance,
    //       }
    //     : null;
    //   const mirrorSocial = !!state.mirror
    //     ? {
    //         member_id: member_id,
    //         type: 'mirror',
    //         url: state.mirror,
    //       }
    //     : null;
    //   const payload = {
    //     member: {
    //       member_id: member_id,
    //       username: state.nickname || discord.username,
    //       did: 'User did',
    //       open_for_opportunity: true,
    //       captain: false,
    //       profile_picture: profile_picture,
    //       name: discord.username,
    //       email: discord.email,
    //       about: '',
    //       skills: [],
    //     },
    //     socials: [
    //       !!twitterSocial ? twitterSocial : null,
    //       !!dribbleSocial ? dribbleSocial : null,
    //       !!behanceSocial ? behanceSocial : null,
    //       !!mirrorSocial ? mirrorSocial : null,
    //     ].filter((social) => !!social),
    //     onBoarding: {
    //       member_id: member_id,
    //       admin: account_type === 'admin',
    //       contributor: account_type === 'contributor',
    //       type_of_work: [],
    //     },
    //   } as unknown as onboardingUpdateRequest;
    //   onboardingUpdate(payload)
    //     .unwrap()
    //     .then((res) => {
    //       console.log(res);
    //       onNextModal?.();
    //     })
    //     .catch((err) => {
    //       navigate('/signup');
    //       console.log(err);
    //     });
    // } else
    if (step >= step_titles1.length) {
      const localData = localStorage.getItem('signUp');
      const parsedData = JSON.parse(localData!);
      const member_id = parsedData.member_id;
      const account_type = parsedData.account_type;
      const discord = parsedData.discord;
      const twitterSocial = !!state.twitter
        ? {
            member_id: member_id,
            type: 'twitter',
            url: state.twitter,
          }
        : null;
      const dribbleSocial = !!state.dribbble
        ? {
            member_id: member_id,
            type: 'dribbble',
            url: state.dribbble,
          }
        : null;
      const behanceSocial = !!state.behance
        ? {
            member_id: member_id,
            type: 'behance',
            url: state.behance,
          }
        : null;
      const mirrorSocial = !!state.mirror
        ? {
            member_id: member_id,
            type: 'mirror',
            url: state.mirror,
          }
        : null;
      const did = localStorage.getItem('did');

      const payload = {
        member: {
          member_id: member_id,
          username: state.nickname || discord.username,
          did: did!,
          open_for_opportunity: true,
          captain: false,
          profile_picture: profile_picture,

          name: discord.username,
          email: discord.email,
          about: '',
          skills: [],
        },
        socials: [
          !!twitterSocial ? twitterSocial : null,
          !!dribbleSocial ? dribbleSocial : null,
          !!behanceSocial ? behanceSocial : null,
          !!mirrorSocial ? mirrorSocial : null,
        ].filter((social) => !!social),
        onBoarding: {
          member_id: member_id,
          admin: account_type === 'admin',
          contributor: account_type === 'contributor',
          type_of_work: [],
        },
      } as unknown as onboardingUpdateRequest;
      if (account_type === 'admin' && !!state.department) {
        createDepartment({
          daoId: localStorage.getItem('daoId')!,
          departments: state.department,
        })
          .unwrap()
          .then((res) => {
            console.log(res);
          })
          .catch((err) => {
            console.log(err);
          });
      }
      onboardingUpdate(payload)
        .unwrap()
        .then((res) => {
          console.log(res);
          onNextModal?.();
        })
        .catch((err) => {
          navigate('/signup');
          console.log(err);
        })
        .then(() => {
          try {
            if (account_type === 'admin') {
              adminOboarded({
                daoId: localStorage.getItem('daoId') || '',
                onboarding: true,
                memeber_id: member_id,
                updated_by: member_id,
              });
            }
          } catch (err) {
            console.log(err);
          }
        });
    } else {
      if (account_type !== 'admin') {
        checkUserName(state.nickname)
          .unwrap()
          .then((res) => {
            if (!res.data?.exist) setStep(step + 1);
          });
      } else {
        setStep(step + 1);
      }
    }
  };
  useEffect(() => {
    const localData = localStorage.getItem('signUp');
    const parsedData = JSON.parse(localData!);
    const account_type = parsedData.account_type;
    if (account_type === 'admin') onChangeStep();
  }, []);
  return (
    <Modal className="profile-setup">
      <header className="profile-setup__header">
        {step !== 1 && account_type !== 'admin' && <BackButton onClick={onPrevStep} />}
      </header>
      <ModalTitle
        icon="/img/icons/setup.png"
        suptitle={`step ${step}/2`}
        title={account_type === 'admin' ? step_titles2[step - 1] : step_titles1[step - 1]}
      />
      {step === 1 && (
        <SetupImgName
          onOpenOpensea={() => setOpenOpensea(true)}
          state={state}
          setState={setState}
        />
      )}
      {/* {step === 2 && <SetupBiography state={state} setState={setState} />} */}
      {step === 2 && account_type === 'admin' && (
        <SetupSkills state={state} setState={setState} />
      )}
      {step === 2 && account_type !== 'admin' && (
        <SetupSocials state={state} setState={setState} />
      )}
      <div className="modal-controls profile-setup__controls">
        {/* <ControlButton title="Skip" onClick={onChangeStep} variant="outline" /> */}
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
