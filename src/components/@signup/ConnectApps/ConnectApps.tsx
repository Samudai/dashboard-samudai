import Modal from '../Modal/Modal';
import Discord from '../icons/Discord';
import Github from '../icons/Github';
import Notion from '../icons/Notion';
import { ConnectList, ControlButton, ModalTitle } from '../elements';
import { ConnectAppsProps } from '../types';
import './ConnectApps.scss';

const ConnectApps: React.FC<ConnectAppsProps> = ({ onChangeModal }) => {
  return (
    <Modal>
      <ModalTitle
        icon={require('../icons/apps.png')}
        title="Connect to different Apps"
      />
      <ConnectList className="connect-apps__list">
        <ConnectList.Item
          title="Discord"
          icon={<Discord />}
          onClick={() => null}
        />
        <ConnectList.Item
          title="Notion"
          icon={<Notion />}
          onClick={() => null}
        />
        <ConnectList.Item
          title="GitHub"
          icon={<Github />}
          onClick={() => null}
        />
      </ConnectList>
      <div className="modal-controls connect-apps__controls">
        <ControlButton title="Next" onClick={onChangeModal} />
      </div>
    </Modal>
  );
};
export default ConnectApps;
