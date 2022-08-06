import React from 'react';
import { selectCEEvent } from 'store/features/popup/popupSlice';
import { useTypedSelector } from 'hooks/useStore';
import { PopupBox } from '../components';
import CreateEditPopup from './CreateEditPopup';
import './CreateEditEvent.scss';

const CreateEditEvent: React.FC = () => {
  const { type } = useTypedSelector(selectCEEvent);

  return (
    <PopupBox
      className="ce-event__popup"
      active={['create', 'edit'].includes(type || "none")}
    >
      <CreateEditPopup />
    </PopupBox>
  );
};

export default CreateEditEvent;
