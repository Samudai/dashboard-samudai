import { useState } from 'react';
import { CSSTransition, SwitchTransition } from 'react-transition-group';
import { useEffect, useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { CSSTransition, SwitchTransition } from 'react-transition-group';
import axios from 'axios';
import { toggleSidebar } from 'store/features/app/slice';
import { useDiscordMutation } from 'store/services/Login/login';
import { discordRequest } from 'store/services/Login/model';
import { useTypedDispatch } from 'hooks/useStore';
import {
  Complete,
  ConnectApps,
  ConnectWallet,
  ProfileSetup,
  StartAs,
} from 'components/@signup';
import { SignUpModals, SignUpState } from './types';
import 'styles/pages/sign-up.scss';

const initialState: SignUpState = {
  img: null,
  account_type: null,
  nickname: '',
  biography: '',
  skills: [],
  twitter: '',
  behance: '',
  dribbble: '',
  mirror: '',
  department: [],
};

const SignUp: React.FC = () => {
  const [state, setState] = useState<SignUpState>(initialState);
  const [modal, setModal] = useState<SignUpModals>(SignUpModals.ConnectWallet);
  const [discordUpdate] = useDiscordMutation();
  const dispatch = useTypedDispatch();
  const navigate = useNavigate();

  const getActiveModal = (current: SignUpModals, element: JSX.Element) => {
    if (current === modal) {
      return element;
    }
  };
  const onNextModal = (modal: SignUpModals) => {
    setModal(modal);
  };

  useEffect(() => {
    localStorage.removeItem('discord');
    localStorage.removeItem('notion');
    localStorage.removeItem('github');
    localStorage.removeItem('signUp');
    localStorage.removeItem('jwt');
    dispatch(toggleSidebar(false));
    return () => {
      dispatch(toggleSidebar(true));
    };
  }, []);

  // useEffect(() => {
  //   const fragment = new URLSearchParams(window.location.hash.slice(1));
  //   const [accessToken, tokenType] = [
  //     fragment.get('access_token'),
  //     fragment.get('token_type'),
  //   ];
  //   if (!!tokenType) {
  //     axios
  //       .get('https://discord.com/api/users/@me', {
  //         headers: {
  //           authorization: `${tokenType} ${accessToken}`,
  //         },
  //       })
  //       .then(({ data: response }) => {
  //         const localData = localStorage.getItem('signUp');
  //         console.log('localData', localData);
  //         let storedData = !!localData
  //           ? { ...JSON.parse(localData), discord: response }
  //           : navigate('/signup');
  //         console.log(storedData);
  //         localStorage.setItem('signUp', JSON.stringify(storedData));
  //         const temp = { ...response };
  //         temp.discord_user_id = temp.id;
  //         delete temp.id;
  //         const payload = {
  //           discord: temp,
  //           memberId: storedData.member_id,
  //         } as unknown as discordRequest;
  //         discordUpdate(payload)
  //           .unwrap()
  //           .then((res) => {
  //             console.log(res);
  //             setModal(SignUpModals.ConnectApps);
  //           });
  //       })
  //       .catch((err) => {
  //         console.error(err);
  //       });
  //   }
  // }, []);

  return (
    <div className="sign-up">
      <SwitchTransition mode="out-in">
        <CSSTransition key={modal} classNames="modal" timeout={500}>
          <div className="sign-up__modal">
            {getActiveModal(
              SignUpModals.ConnectWallet,
              <ConnectWallet onNextModal={() => onNextModal(SignUpModals.StartAs)} />
            )}
            {getActiveModal(
              SignUpModals.StartAs,
              <StartAs
                state={state}
                setState={setState}
                onNextModal={() => onNextModal(SignUpModals.ConnectApps)}
              />
            )}
            {getActiveModal(
              SignUpModals.ConnectApps,
              <ConnectApps onNextModal={() => onNextModal(SignUpModals.ProfileSetup)} />
            )}
            {getActiveModal(
              SignUpModals.ProfileSetup,
              <ProfileSetup
                state={state}
                setState={setState}
                onNextModal={() => onNextModal(SignUpModals.Complete)}
              />
            )}
            {getActiveModal(SignUpModals.Complete, <Complete />)}
          </div>
        </CSSTransition>
      </SwitchTransition>
    </div>
  );
};

export default SignUp;
