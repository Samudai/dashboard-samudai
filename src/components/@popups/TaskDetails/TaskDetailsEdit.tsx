import React, { useState } from 'react';
import Linkify from 'react-linkify';
import { useParams } from 'react-router-dom';
import Popup from '../components/Popup/Popup';
import TaskAttachments from './elements/TaskAttachments';
import TaskComments from './elements/TaskComments';
import TaskContainer from './elements/TaskContainer';
import TaskInfo from './elements/TaskInfo';
import TaskSubtasks from './elements/TaskSubtasks';
import AddContributor from './views/AddContributor';
import UserProfileDetails from './views/UserProfileDetails';
import { ActivityEnums } from '@samudai_xyz/gateway-consumer-types';
import { ProjectResponse, TaskResponse } from '@samudai_xyz/gateway-consumer-types/dist/types';
import { clsx } from 'clsx';
import dayjs from 'dayjs';
import { useTaskUpdateMutation } from 'store/services/projects/totalProjects';
import store from 'store/store';
import useInput from 'hooks/useInput';
import usePopup from 'hooks/usePopup';
import Button from 'ui/@buttons/Button/Button';
import Checkbox from 'ui/@form/Checkbox/Checkbox';
import TextArea from 'ui/@form/TextArea/TextArea';
import Members from 'ui/Members/Members';
import AttachmentIcon from 'ui/SVG/AttachmentIcon';
import PenIcon from 'ui/SVG/PenIcon';
import PlusIcon from 'ui/SVG/PlusIcon';
import UserInfo from 'ui/UserInfo/UserInfo';
import UserSkill from 'ui/UserSkill/UserSkill';
import { updateActivity } from 'utils/activity/updateActivity';
import { toCamelCase } from 'utils/format';
import { dynamicColumnType } from 'utils/helpers/KanbanHelper';
import { toast } from 'utils/toast';
import { getMemberId } from 'utils/utils';
import styles from './styles/TaskDetails.module.scss';


interface IMember {
  member_id: string;
  username: string;
  profile_picture?: string | null;
}

interface TaskDetailsProps {
  task?: TaskResponse;
  project: ProjectResponse;
  status: dynamicColumnType[];
  onClose: () => void;
}

const TaskDetailsEdit: React.FC<TaskDetailsProps> = ({
  project,
  task,
  status,
  onClose,
}) => {
  const contributorPopup = usePopup();
  const profilePopup = usePopup();
  const [updateTask] = useTaskUpdateMutation();
  const [description, setDescription] = useInput<HTMLTextAreaElement>(
    task?.description || ''
  );
  const {daoid} = useParams();
  const [title, setTitle] = useInput<HTMLTextAreaElement>(task?.title || '');
  const [profile, setProfile] = useState<IMember | null>(null);
  const [deadlineDate, setDeadlineDate] = useState();
  const [showComments, setShowComments] = useState(false);
  const handleSave = async () => {
    try {
      const payload = {
        task: {
          task_id: task?.task_id!,
          title,
          description,
          created_by: task?.created_by!,
          position: task?.position!,
          updated_by: getMemberId(),
          poc_member_id: task?.poc_member_id!,
          github_issue: task?.github_issue!,
          tags: task?.tags!,
          deadline: deadlineDate!,
          assignee_member: task?.assignee_member!,
          assignee_clan: task?.assignee_clan!,
          feedback: task?.feedback!,
          notion_page: task?.notion_page!,
          notion_property: '',
        },
      };
      const res = await updateTask(payload);
      onClose();
    } catch (err: any) {
      toast('Failure', 5000, 'Something went wrong', err?.data?.message)();
    }
  };

  if (!project || !task) {
    return null;
  }

  const handleClickShowProfile = (user: IMember) => {
    setProfile(user);
    profilePopup.open();
  };

  const handleCloseContributor = () => {
    if (!profilePopup.active) {
      contributorPopup.close();
    }
  };

  const statusName = status.find((val) => val.id === task?.col);

  return (
    <React.Fragment>
      <Popup className={styles.root}>
        <div className={clsx(styles.main, styles[toCamelCase('review')])}>
          <header className={styles.headTitle}>Edit Task Details</header>
          <h4 className={styles.subtitle} style={{ marginBottom: '10px' }}>
            Title
          </h4>
          {/* <header className={styles.headTitle}>
            <h3 className={styles.headTitle}>Task Details Edit</h3>
            {statusName?.name === 'done' && (
              <Button color="green">Claim verifiable cresentials</Button>
            )}
            {statusName?.name !== 'done' && (
              <button className={styles.headBtn}>
                <PenIcon />
              </button>
            )}
          </header> */}
          <TextArea
            placeholder="Tiitle..."
            value={title}
            onChange={setTitle}
            className={styles.textArea}
          />
          {/* <p className={styles.name}>{task.title}</p> */}
          {/* Task Info */}
          <TaskInfo
            // category={task?.}
            edit
            setDeadlineDate={setDeadlineDate}
            deadline={task?.deadline || ''}
            status={statusName?.name || ''}
          />
          <h4 className={styles.subtitle} style={{ marginBottom: '10px' }}>
            Description
          </h4>

          <TextArea
            placeholder="Description..."
            value={description}
            onChange={setDescription}
            className={styles.textArea}
          />
          {/* <Linkify
              componentDecorator={(decoratedHref, decoratedText, key) => (
                <a target="blank" href={decoratedHref} key={key}>
                  {decoratedText}
                </a>
              )}
            >
              {task.description}
            </Linkify> */}
          {/* <Linkify properties={{ target: '_blank' }}>{task.description}</Linkify> */}

          {/* Comments */}
          {/* <div className={styles.comments}>
            <div className={styles.commentsHead}>
              <h4 className={styles.subtitle}>Comments</h4>
              <button
                className={styles.commentsAllBtn}
                onClick={setShowComments.bind(null, !showComments)}
              >
                {showComments ? 'Hide All' : 'See All'}
              </button>
            </div>
            <TaskComments
              showComments={showComments}
              comments={task.comments}
              taskId={task?.task_id}
            />
          </div> */}
          {/* Tags */}
          {/* {!!task.tags && task.tags?.length > 0 && (
            <>
              <h4 className={styles.subtitle}>Tags</h4>
              <div className={styles.labels}>
                <ul className={styles.labelsList}>
                  {task.tags?.map((label) => (
                    <UserSkill className={styles.labelsItem} skill={label} />
                  ))}
                  <li className={styles.labelsAdd}>
                    <PlusIcon />
                    <span>Add tech stack</span>
                  </li>
                </ul>
              </div>
            </>
          )} */}
          {/* Contributors */}
          {/* <h4 className={clsx(styles.subtitle, styles.gray)}>Contributors</h4>
          <div className={styles.contributors}>
            <Members className={styles.contributorsList} users={task?.assignees} />
            <Button
              color="orange"
              className={styles.contributorsBtn}
              onClick={contributorPopup.open}
            >
              <PlusIcon />
              <span>Add</span>
            </Button>
          </div> */}
          {/* Manager */}
          <div className={styles.manager}>
            <UserInfo className={styles.managerInfo} data={project.poc_member} />
            <button className={styles.managerBtn}>
              <img src="/img/icons/user-edit.svg" alt="user-edit" />
              <span>Point of contact</span>
            </button>
          </div>
          {/* Sub Tasks */}
          {/* <div className={styles.task}>
            <h4 className={styles.subtitle}>Sub Tasks</h4>
            <p className={styles.taskCount}>{task?.subtasks?.length || 0}</p>
            <Checkbox className={styles.taskCheckbox} active />
          </div>
          <TaskSubtasks subtasks={task.subtasks} /> */}
          {/* Attachments */}
          {/* <h4 className={styles.attachmentsTitle}>
            <AttachmentIcon />
            <p className={styles.subtitle}>Attachments</p>
            <strong>{task?.files?.length}</strong>
          </h4>
          <TaskAttachments task={task} /> */}
          <div
            style={{
              marginTop: '40px',
              display: 'flex',
              justifyContent: 'space-evenly',
            }}
          >
            <Button color="orange" onClick={onClose}>
              Cancel
            </Button>
            <Button color="green" onClick={handleSave}>
              Save
            </Button>
          </div>
        </div>
      </Popup>
      <TaskContainer
        active={contributorPopup.active}
        onClose={handleCloseContributor}
        className={styles.addContributor}
      >
        <AddContributor onShowProfile={handleClickShowProfile} user={task.assignees} />
      </TaskContainer>
      <TaskContainer
        active={profilePopup.active}
        onClose={profilePopup.close}
        className={styles.userProfile}
      >
        <UserProfileDetails profile={profile} />
      </TaskContainer>
    </React.Fragment>
  );
};

export default TaskDetailsEdit;