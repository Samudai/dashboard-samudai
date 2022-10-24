import { Activity, ActivityEnums } from '@samudai_xyz/gateway-consumer-types/';
import { Visibility } from '@samudai_xyz/gateway-consumer-types/dist/types/jobs/enums';
import store from 'store/store';
import { getMemberId } from 'utils/utils';
import { RequestType, sendActivityUpdate } from './sendActivityUpdate';

export declare type ActionObj = {
  type: string;
  value: {
    title?: string;
    from?: string;
    to?: string;
  };
};

const getAction = (actionObj: ActionObj) => {
  const username = store.getState().commonReducer.userName;

  // Task
  if (actionObj.type === 'taskCreated') {
    return `${username} created a new task: ${actionObj.value.title}' `;
  }
  if (actionObj.type === 'taskUpdated') {
    return `${username} updated task: '${actionObj.value.title}' from ${actionObj.value.from} to ${actionObj.value.to}`;
  }

  // Project
  if (actionObj.type === 'projectCreated') {
    return `${username} created project: '${actionObj.value.title}' `;
  }
  if (actionObj.type === 'projectUpdated') {
    return `${username} updated project: '${actionObj.value.title}' `;
  }

  // Reviews
  if (actionObj.type === 'reviewAdded') {
    return `${username} added Review' `;
  }

  // Integrations
  if (actionObj.type === 'snapshotAdded') {
    return `${username} added Snapshot connection' `;
  }
  if (actionObj.type === 'snapshotUpdated') {
    return `${username} updated Snapshot connection' `;
  }
  // similarly for Gcal, twitter, etc

  // Blogs
  if (actionObj.type === 'blogAdded') {
    return `${username} Added Blogs' `;
  }

  // Discussions
  if (actionObj.type === 'discussionAdded') {
    return `${username} created a new Discussion: ${actionObj.value.title}' `;
  }
  if (actionObj.type === 'discussionUpdated') {
    return `${username} updated discussion: ${actionObj.value.title}' `;
  }

  // Access
  if (actionObj.type === 'daoAccessUpdated') {
    return `${username} updated Access for DAO' `;
  }

  // Common Access
  if (actionObj.type === 'projectCommonAccessUpdated') {
    return `${username} updated Access for Manage Project across DAO' `;
  }
  if (actionObj.type === 'taskCommonAccessUpdated') {
    return `${username} updated Access for Manage Task across DAO' `;
  }
  if (actionObj.type === 'viewCommonAccessUpdated') {
    return `${username} updated view Access for DAO' `;
  }

  // 

};

const getExtras = (type: RequestType, extras: any) => {
  if (type === RequestType.TASK) {
    return {
      taskId: extras.task_id,
      projectId: extras.project_id,
    };
  }
};

export const updateActivity: {
  (data: {
    actionObj: ActionObj;
    visibility: ActivityEnums.Visibility;
    context: ActivityEnums.Context;
    type: RequestType;
    extras?: any;
  }): void;
} = (data: any) => {
  const payload = {} as Activity;
  payload.action = getAction(data.actionObj)!;
  payload.timestamp = Date.now();
  payload.context = data.context;
  payload.member = {
    member_id: getMemberId(),
    username: store.getState().commonReducer.userName,
    profile_picture: store.getState().commonReducer.profilePicture,
  };
  payload.visibility = data.visibility;
  payload.access = 'Member';
  sendActivityUpdate(payload, data.type, data.extras);
};

/*
{
    dao_id: string;
    member_id: string;
    project_id?: string;
    task_id?: string;
    discussion_id?: string;
    job_id?: string;
    payment_id?: string;
    bounty_id?: string;
    action_type: ActionType;
    visibility: Visibility;
    member: {
        username: string;
        profile_picture: string;
    };
    dao: {
        dao_name: string;
        profile_picture: string;
    };
    project?: {
        project_name: string;
    };
    task?: {
        task_name: string;
    };
    action: {
        message: string;
    };
    metadata?: {
        [key: string]: any;
    };
    timestamp_property: any;
};
*/