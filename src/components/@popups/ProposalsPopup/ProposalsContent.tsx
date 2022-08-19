import Popup from '../components/Popup/Popup';
import { toggleProposalsPopup } from 'store/features/popup/slice';
import { useTypedDispatch } from 'hooks/useStore';
import Block from 'components/Block/Block';
import Button from 'ui/Button/Button';
import PlusIcon from 'ui/SVG/PlusIcon';
import React from 'react';

const ProposalsContent: React.FC<{ children: React.ReactNode; }> = ({
  children
}) => {
  const dispatch = useTypedDispatch();

  const handleClose = () => {
    dispatch(toggleProposalsPopup(false));
  };

  return (
    <Popup className="proposals-popup" onClose={handleClose}>
      <Block className="proposals-popup__block">
        <Block.Header className="proposals-popup__header">
          <Block.Title>Recent Proposals</Block.Title>
          <Button className="proposals-popup__add">
            <PlusIcon />
            <span>Add new</span>
          </Button>
        </Block.Header>
        <Block.Scrollable className="proposals-popup__content" component="ul">
          <li className="proposals-item proposals-item_title">
            <div className="proposals-item__col proposals-item__col-info">
              <strong>Proposals</strong>
            </div>
            <div className="proposals-item__col proposals-item__col-progress">
              <div className="proposals-item__progress proposals-item__progress_for">
                <strong>Votes for</strong>
              </div>
              <div className="proposals-item__progress proposals-item__progress_against">
                <strong>Votes against</strong>
              </div>
            </div>
            <div className="proposals-item__col proposals-item__col-status">
              <strong>Status</strong>
            </div>
          </li>
          {children}
        </Block.Scrollable>
      </Block>
    </Popup>
  );
};

export default ProposalsContent;
