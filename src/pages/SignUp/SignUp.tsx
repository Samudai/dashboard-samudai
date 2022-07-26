import { useEffect, useState } from 'react';
import { CSSTransition, SwitchTransition } from 'react-transition-group';
import { toggleSidebar } from 'store/features/app/appSlice';
import { useTypedDispatch } from 'hooks/useStore';
import {
  Complete,
  ConnectApps,
  ConnectWallet,
  Jobs,
  ProfileSetup,
  StartAs,
} from 'components/@signup';
import { SignUpModals, SignUpState } from './types';
import './SignUp.scss';

const initialState: SignUpState = {
  img: null,
  nickname: '',
  biography: '',
  skills: [],
  twitter: '',
  behance: '',
  dribbble: '',
  unknown: '',
};

const SignUp: React.FC = () => {
  const [state, setState] = useState<SignUpState>(initialState);
  const [modal, setModal] = useState<SignUpModals>(SignUpModals.ProfileSetup);
  const dispatch = useTypedDispatch();

  const getActiveModal = (current: SignUpModals, element: JSX.Element) => {
    if (current === modal) {
      return element;
    }
  };

  const onChangeModal = (modal: SignUpModals) => {
    setModal(modal);
  };

  useEffect(() => {
    dispatch(toggleSidebar(false));
    return () => {
      dispatch(toggleSidebar(true));
    };
  }, []);

  return (
    <div className="sign-up">
      <SwitchTransition mode="out-in">
        <CSSTransition key={modal} classNames="modal-wrapper" timeout={500}>
          <div className="sign-up__modal">
            {getActiveModal(
              SignUpModals.ConnectWallet,
              <ConnectWallet
                onChangeModal={() => onChangeModal(SignUpModals.StartAs)}
              />
            )}
            {getActiveModal(
              SignUpModals.StartAs,
              <StartAs
                onChangeModal={() => onChangeModal(SignUpModals.ConnectApps)}
              />
            )}
            {getActiveModal(
              SignUpModals.ConnectApps,
              <ConnectApps
                onChangeModal={() => onChangeModal(SignUpModals.ProfileSetup)}
              />
            )}
            {getActiveModal(
              SignUpModals.ProfileSetup,
              <ProfileSetup
                state={state}
                setState={setState}
                onChangeModal={() => onChangeModal(SignUpModals.Complete)}
              />
            )}
            {getActiveModal(
              SignUpModals.Complete,
              <Complete
                // onChangeModal={() => onChangeModal(SignUpModals.Jobs)}
              />
            )}
            {/* {getActiveModal(SignUpModals.Jobs, <Jobs />)} */}
          </div>
        </CSSTransition>
      </SwitchTransition>
    </div>
  );
};

export default SignUp;
