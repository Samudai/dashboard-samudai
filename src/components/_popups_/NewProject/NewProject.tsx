import React from 'react';
import { useTypedDispatch, useTypedSelector } from '@hooks/useStore';
import { selectPopups, toggleNewProject } from '@store/features/popup/popupSlice';
import Popup from '../Popup/Popup';
import PopupWrapper from '../PopupWrapper/PopupWrapper';
import NewProjectHead from './elements/Head';
import NewProjectForm from './elements/Form';
import './NewProject.scss';

const NewProject: React.FC = () => {
  const { newProject } = useTypedSelector(selectPopups);
  const dispatch = useTypedDispatch();

  const onClose = () => {
    dispatch(toggleNewProject(false));
  };

  return (
    <Popup
      className="new-project__popup"
      scrollableClass="new-project__scrollable"
      active={newProject}
    >
      <PopupWrapper className="new-project" onClose={onClose}>
        <NewProjectHead />
        <NewProjectForm />
      </PopupWrapper>
    </Popup>
  );
};

export default NewProject;
