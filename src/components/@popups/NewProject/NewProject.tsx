import React from 'react';
import PopupWrapper from '../Popup/Popup';
import Popup from '../Popup/PopupBox';
import NewProjectForm from './elements/Form';
import {
  selectPopups,
  toggleNewProject,
} from 'store/features/popup/popupSlice';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import PopupTitle from 'ui/PopupTitle/PopupTitle';
import './NewProject.scss';

const NewProject: React.FC = () => {
  const { newProject } = useTypedSelector(selectPopups);
  const dispatch = useTypedDispatch();

  const onClose = () => {
    dispatch(toggleNewProject(false));
  };

  return (
    <Popup className="new-project__popup" active={newProject}>
      <PopupWrapper className="new-project" onClose={onClose}>
        <PopupTitle
          className="new-project__head"
          icon="/img/icons/handshake.png"
          title={
            <>
              Add <span>New</span> Project
            </>
          }
        />
        <NewProjectForm />
      </PopupWrapper>
    </Popup>
  );
};

export default NewProject;
