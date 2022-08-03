import { useEffect } from 'react';
import Button from './components/DevModalsButton';
import clsx from 'clsx';
import { toggleSidebar } from 'store/features/app/appSlice';
import { getStatusPopup } from 'store/features/popup/handlers';
import {
  selectPopups,
  toggleCreateEditEvent,
} from 'store/features/popup/popupSlice';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import './DevModals.scss';
import CreateEditEvent from 'components/@popups/CreateEditEvent/CreateEditEvent';

const DevModals: React.FC = () => {
  const popups = useTypedSelector(selectPopups);
  const dispatch = useTypedDispatch();

  useEffect(() => {
    dispatch(toggleSidebar(false));
  }, []);

  const openCreateEvent = () => {
    dispatch(
      toggleCreateEditEvent({
        type: 'create',
        data: {
          title: 'Google job interview',
          time: '09:00 AM',
          location: 'Zoom meeting',
        },
      })
    );
  };

  const openEditEvent = () => {
    dispatch(
      toggleCreateEditEvent({
        type: 'edit',
        data: null,
      })
    );
  };

  return (
    <div
      className={clsx('dev-modals__wrapper', {
        active: getStatusPopup(popups),
      })}
    >
      <div className="container">
        <div className="dev-modals">
          <h1 className="dev-modals__title">DEV Page | Modals</h1>
          <ul className="dev-modals__list">
            <Button onClick={openCreateEvent} title="Create event" />
            <Button onClick={openEditEvent} title="Edit event" />
          </ul>
        </div>
      </div>
      <CreateEditEvent />
    </div>
  );
};

export default DevModals;
