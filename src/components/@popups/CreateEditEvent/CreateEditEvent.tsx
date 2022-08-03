import PopupBox from '../Popup/PopupBox';
import PopupWrapper from '../Popup/Popup';
import {
  selectCEEvent,
  toggleCreateEditEvent,
} from 'store/features/popup/popupSlice';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import PopupTitle from 'ui/PopupTitle/PopupTitle';
import { formatCapitalizeFirst } from 'utils/format';
import './CreateEditEvent.scss';

const CreateEditEvent: React.FC = () => {
  const { type, data } = useTypedSelector(selectCEEvent);
  const dispatch = useTypedDispatch();

  const onClose = () => {
    dispatch(toggleCreateEditEvent({ data: null, type: 'none' }));
  };

  const onCreateEvent = () => {};
  const onEditEvent = () => {};

  return (
    <PopupBox
      className="ce-event__popup"
      active={['create', 'edit'].includes(type)}
    >
      <PopupWrapper className="ce-event" onClose={onClose}>
        <PopupTitle
          title={formatCapitalizeFirst(type) + ' Event'}
          icon="/img/icons/wall-clock.png"
        />
      </PopupWrapper>
    </PopupBox>
  );
};

export default CreateEditEvent;
