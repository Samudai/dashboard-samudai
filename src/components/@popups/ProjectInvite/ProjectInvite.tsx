import React from 'react';
import { selectPopups } from 'store/features/popup/popupSlice';
import { useTypedSelector } from 'hooks/useStore';
import { PopupBox } from '../components';
import ProjectInvitePopup from './ProjectInvitePopup';
import './ProjectInvite.scss';

const ProjectInvite: React.FC = (props) => {
  const { projectInvite } = useTypedSelector(selectPopups);

  return (
    <PopupBox active={projectInvite} className="project-invite__popup">
      <ProjectInvitePopup />
    </PopupBox>
  );
};

export default ProjectInvite;
