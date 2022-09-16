import Modal from '../Modal/Modal';
import Discord from '../icons/Discord';
import Github from '../icons/Github';
import Notion from '../icons/Notion';
import { ConnectList, ControlButton, ModalTitle } from '../elements';
import { ConnectAppsProps } from '../types';
import './ConnectApps.scss';

const ConnectApps: React.FC<ConnectAppsProps> = ({ onNextModal }) => {
  return (
    <Modal>
      <ModalTitle icon="/img/icons/apps.png" title="Connect to different Apps" />
      <ConnectList className="connect-apps__list">
        <ConnectList.Item
          title="Discord"
          icon={<Discord />}
          onClick={() => {
            window.open(
              'https://discord.com/api/oauth2/authorize?client_id=1019979094965899295&redirect_uri=http%3A%2F%2Flocalhost%3A3000%2Fsignup&response_type=token&scope=identify%20email'
            );
          }}
        />
        <ConnectList.Item title="Github" icon={<Github />} onClick={() => null} />
        <ConnectList.Item title="Notion" icon={<Notion />} onClick={() => null} />
      </ConnectList>
      <div className="modal-controls connect-apps__controls">
        <ControlButton title="Next" onClick={onNextModal} />
      </div>
    </Modal>
  );
};
export default ConnectApps;
