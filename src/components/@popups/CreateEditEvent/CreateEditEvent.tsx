import React from 'react';
import { selectCEEvent } from 'store/features/popup/slice';
import { useTypedSelector } from 'hooks/useStore';
import CreateEditPopup from './CreateEditPopup';
import './CreateEditEvent.scss';
import PopupBox from '../components/PopupBox/PopupBox';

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
