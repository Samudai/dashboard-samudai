import React from 'react';
import NewProjectForm from './elements/Form';
import {
  selectPopups,
  toggleNewProject,
} from 'store/features/popup/slice';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import './NewProject.scss';
import Popup from '../components/Popup/Popup';
import PopupBox from '../components/PopupBox/PopupBox';
import PopupTitle from '../components/PopupTitle/PopupTitle';

const NewProject: React.FC = () => {
  const { newProject } = useTypedSelector(selectPopups);
  const dispatch = useTypedDispatch();

  const onClose = () => {
    dispatch(toggleNewProject(false));
  };

  return (
    <PopupBox className="new-project__popup" active={newProject}>
      <Popup className="new-project" onClose={onClose}>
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
