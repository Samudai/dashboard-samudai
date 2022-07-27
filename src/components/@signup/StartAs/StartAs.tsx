import Modal from '../Modal/Modal';
import clsx from 'clsx';
import { TypeOf } from 'root/@types';
import { SignUpState } from 'pages/SignUp/types';
import { ControlButton, ModalTitle } from '../elements';
import { StartAsProps } from '../types';
import './StartAs.scss';

type AccountType = TypeOf<SignUpState, 'account_type'>;

const StartAs: React.FC<StartAsProps> = ({ state, setState, onNextModal }) => {
  const onChangeAccountType = (type: AccountType) => {
    setState((prev) => ({ ...prev, account_type: type }));
  };

  const getActiveBtn = (type: AccountType) => {
    return state.account_type === type ? '--active' : null;
  };

  return (
    <Modal>
      <ModalTitle icon={require('../icons/user.png')} title="Start as..." />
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
        <ControlButton title="Next" onClick={onNextModal} />
      </div>
    </Modal>
  );
};

export default StartAs;
