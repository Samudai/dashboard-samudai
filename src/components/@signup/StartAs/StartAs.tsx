import { useEffect } from 'react';
import Modal from '../Modal/Modal';
import clsx from 'clsx';
import { SignUpState } from 'pages/sign-up/types';
import { ControlButton, ModalTitle } from '../elements';
import { StartAsProps } from '../types';
import './StartAs.scss';

type AccountType = SignUpState['account_type'];

const StartAs: React.FC<StartAsProps> = ({ state, setState, onNextModal }) => {
  const onChangeAccountType = (type: AccountType) => {
    const localData = localStorage.getItem('signUp');
    console.log(localData, !!localData);
    let sotredData =
      localData !== null
        ? { ...JSON.parse(localData), account_type: type }
        : { account_type: type };
    localStorage.setItem('signUp', JSON.stringify(sotredData));
    setState((prev) => ({ ...prev, account_type: type }));
  };

  const getActiveBtn = (type: AccountType) => {
    return state.account_type === type ? '--active' : null;
  };

  useEffect(() => {
    const localData = localStorage.getItem('signup');
    console.log(localData, !!localData);
  }, []);

  return (
    <Modal>
      <ModalTitle icon="/img/icons/user-laptop.png" title="Start as..." />
      <div className="startas__sign">
        <button
          className={clsx('startas__btn', getActiveBtn('contributor'))}
          onClick={onChangeAccountType.bind(null, 'contributor')}
        >
          <span>Contributor</span>
        </button>
        <button
          className={clsx('startas__btn', getActiveBtn('admin'))}
          onClick={onChangeAccountType.bind(null, 'admin')}
        >
          <span>DAO Admin</span>
        </button>
      </div>
      <div className="modal-controls startas__controls">
        {!!state.account_type && <ControlButton title="Next" onClick={onNextModal} />}
      </div>
    </Modal>
  );
};

export default StartAs;
