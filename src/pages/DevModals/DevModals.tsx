import { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import Button from './components/DevModalsButton';
import clsx from 'clsx';
import { toggleSidebar } from 'store/features/app/slice';
import { getStatusPopup } from 'store/features/popup/handlers';
import {
  selectPopups,
  toggleActivity,
  toggleCreateEditEvent,
  toggleDiscordRole,
  toggleNewProject,
  toggleProjectInvite,
} from 'store/features/popup/slice';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import Activity from 'components/@popups/Activity/Activity';
import CreateEditEvent from 'components/@popups/CreateEditEvent/CreateEditEvent';
import DiscordRole from 'components/@popups/DiscordRole/DiscordRole';
import NewProject from 'components/@popups/NewProject/NewProject';
import ProjectInvite from 'components/@popups/ProjectInvite/ProjectInvite';
import ArrowLeftIcon from 'ui/SVG/ArrowLeftIcon';
import './DevModals.scss';

const DevModals: React.FC = () => {
  const popups = useTypedSelector(selectPopups);
  const dispatch = useTypedDispatch();

  useEffect(() => {
    dispatch(toggleSidebar(false));

    return () => {
      dispatch(toggleSidebar(true));
    };
  }, []);

  const openCreateEvent = () => {
    dispatch(
      toggleCreateEditEvent({
        type: 'create',
        data: null,
        active: true,
      })
    );
  };

  const openEditEvent = () => {
    dispatch(
      toggleCreateEditEvent({
        active: true,
        type: 'edit',
        data: {
          id: 1,
          title: 'Google job interview',
          time: '09:00 AM',
          location: 'Zoom meeting',
        },
      })
    );
  };

  const openProjectInvite = () => {
    dispatch(toggleProjectInvite(true));
  };

  const openDiscordRole = () => {
    dispatch(toggleDiscordRole(true));
  };

  const openActivity = () => {
    dispatch(toggleActivity(true));
  };

  const openNewProject = () => {
    dispatch(toggleNewProject(true));
  };

  return (
    <div
      className={clsx('dev-modals__wrapper', {
        active: getStatusPopup(popups),
      })}
    >
      <div className="container">
        <div className="dev-modals">
          <div className="dev-modals__header">
            <NavLink className="dev-modals__back" to="/dashboard/admin">
              <div className="dev-modals__back-arrow">
                <ArrowLeftIcon />
              </div>
              <p className="dev-modals__back-text">Back to Dashboard</p>
            </NavLink>
            <h1 className="dev-modals__title">DEV Page | Modals</h1>
          </div>
          <ul className="dev-modals__list">
            <Button onClick={openActivity} title="Activity" />
            <Button onClick={openNewProject} title="New Project" />
            <Button onClick={openCreateEvent} title="Create event" />
            <Button onClick={openEditEvent} title="Edit event" />
            <Button onClick={openProjectInvite} title="Invite" />
            <Button onClick={openDiscordRole} title="Discord Role" />
          </ul>
        </div>
      </div>
      <Activity />
      <NewProject />
      <CreateEditEvent />
      <ProjectInvite />
      <DiscordRole />
    </div>
  );
};

export default DevModals;
