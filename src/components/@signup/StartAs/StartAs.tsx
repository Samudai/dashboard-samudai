import { ControlButton, ModalTitle } from '../elements';
import Modal from '../Modal/Modal';
import { StartAsProps } from '../types';
import './StartAs.scss';

const StartAs: React.FC<StartAsProps> = ({
  onChangeModal
}) => {
  return (
    <Modal>
      <ModalTitle 
        icon={require('../icons/user.png')}
        title="Start as..."
      />
      <div className="startas__sign">
        <button className="startas__btn">
          <span>Contributor</span>
        </button>
        <button className="startas__btn">
          <span>DAO Admin</span>
        </button>
      </div>
      <div className="modal-controls startas__controls">
        <ControlButton title="Next" onClick={onChangeModal} />
      </div>
    </Modal>
  );
};

export default StartAs;
