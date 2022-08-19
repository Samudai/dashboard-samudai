import React from 'react';
import PopupBox from '../components/PopupBox/PopupBox';
import { selectPopups, toggleProjectInvite } from 'store/features/popup/slice';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import ProjectInvitePopup from './ProjectInvitePopup';
import './ProjectInvite.scss';

const ProjectInvite: React.FC = (props) => {
  const { projectInvite } = useTypedSelector(selectPopups);
  const dispatch = useTypedDispatch();

  const handleClose = () => {
    dispatch(toggleProjectInvite(false));
  };

  return (
    <PopupBox
      onClose={handleClose}
      active={projectInvite}
      className="project-invite__popup"
    >
      <ProjectInvitePopup />
    </PopupBox>
  );
};

export default ProjectInvite;
