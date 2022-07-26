import Modal from '../Modal/Modal';
import { ControlButton, ModalTitle } from '../elements';
import { CompleteProps } from '../types';
import './Complete.scss';
import MarkIcon from 'ui/SVG/MarkIcon';
import { useNavigate } from 'react-router-dom';
import routes from 'root/router/routes';

const Complete: React.FC<CompleteProps> = () => {
  const navigate = useNavigate();

  const onClickControl = () => {
    navigate(routes.daoActivity)
  }
  
  return (
    <Modal className="modal-complete">
      <ModalTitle 
        icon={require('../icons/complete.png')}
        title="Complete"
        suptitle='Step 5/5'
      />
      <div className="modal-complete__slider">
        <span></span>
        <span className='--active'></span>
        <span></span>
      </div>
      <div className="modal-complete__content">
        <div className="modal-complete__mark">
          <MarkIcon />
        </div>
        <div className="modal-complete__congratulations">
          Thank you, setup completed!
        </div>
      </div>
      <div className="modal-controls modal-complete__controls">
        <ControlButton
          className="--green"
          title="Complete"
          onClick={onClickControl}
        />
      </div>
    </Modal>
  );
};

export default Complete;
