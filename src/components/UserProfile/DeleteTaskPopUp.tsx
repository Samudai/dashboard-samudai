import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useCreateDiscussionMutation } from 'store/services/Discussion/discussion';
import { useDeleteTaskMutation } from 'store/services/projects/tasks';
import { useDeleteProjectMutation } from 'store/services/projects/totalProjects';
import Popup from 'components/@popups/components/Popup/Popup';
import PopupTitle from 'components/@popups/components/PopupTitle/PopupTitle';
import Loader from 'components/Loader/Loader';
import Button from 'ui/@buttons/Button/Button';
import { cutText } from 'utils/format';
import { toast } from 'utils/toast';
import { getMemberId } from 'utils/utils';
import './styles/ClaimSubdomain.scss';

interface IProps {
  onClose: () => void;
  project?: boolean;
  id: string;
  pid?: string;
}
const DeleteTask: React.FC<IProps> = ({ onClose, project, id, pid }) => {
  const [load, setLoad] = useState<boolean>(false);
  const navigate = useNavigate();
  const { daoid } = useParams();
  const [deleteTask] = useDeleteTaskMutation();
  const [deleteProject] = useDeleteProjectMutation();

  const handleCreateDiscussion = async () => {
    try {
      if (project) {
        await deleteProject(id).unwrap();
        navigate(`/${daoid}/projects`);
        onClose();
      } else {
        await deleteTask(id).unwrap();
        navigate(`/${daoid}/projects`);
        onClose();
      }
    } catch (err) {
      toast('Failure', 5000, 'Unable to delete', '')();
    }
  };

  return (
    <>
      {
        <Popup className="add-payments add-payments_complete">
          <PopupTitle
            className="add-payments__title"
            icon="/img/icons/complete.png"
            title={`Do you want to delete this ${project ? 'project' : 'Task'}?`}
          />
          {/* <div className="add-payments__mark">
            <MarkIcon />
          </div> */}
          {/* <div style={{ display: 'flex' }}></div>

          <span style={{ color: 'white', marginTop: '20px' }}>
            This proposal has no linked discussion, do you want to create a new one?
          </span> */}

          <div style={{ marginTop: '50px', minWidth: '30px' }}>
            <Button
              // className={clsx(styles.add - payments__complete - btn, styles.marginTop)}
              color="orange"
              style={{ width: '100px' }}
              onClick={handleCreateDiscussion}
            >
              <span>Delete</span>
            </Button>
          </div>
        </Popup>
      }
      {load && <Loader />}
    </>
  );
};

export default DeleteTask;
