import React from 'react';
import Popup from '../components/Popup/Popup';
import PopupBox from '../components/PopupBox/PopupBox';
import PopupTitle from '../components/PopupTitle/PopupTitle';
import NewProjectForm from './elements/Form';
import { selectPopups, toggleNewProject } from 'store/features/popup/slice';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import './NewProject.scss';

const NewProject: React.FC = () => {
  const { newProject } = useTypedSelector(selectPopups);
  const dispatch = useTypedDispatch();

  const handleClose = () => {
    dispatch(toggleNewProject(false));
  };

  return (
    <PopupBox className="new-project__popup" active={newProject} onClose={handleClose}>
      <Popup className="new-project">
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
      </Popup>
    </PopupBox>
  );
};

export default NewProject;
