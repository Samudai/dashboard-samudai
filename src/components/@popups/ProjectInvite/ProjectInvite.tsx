import React from 'react';
import { selectPopups } from 'store/features/popup/slice';
import { useTypedSelector } from 'hooks/useStore';
import ProjectInvitePopup from './ProjectInvitePopup';
import './ProjectInvite.scss';
import PopupBox from '../components/PopupBox/PopupBox';

const ProjectInvite: React.FC = (props) => {
  const { projectInvite } = useTypedSelector(selectPopups);

  return (
    <PopupBox active={projectInvite} className="project-invite__popup">
      <ProjectInvitePopup />
    </PopupBox>
  );
};

export default ProjectInvite;
