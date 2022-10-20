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
  if (actionObj.type === 'taskUpdate') {
    return `${username} updated task : '${actionObj.value.title}' from ${actionObj.value.from} to ${actionObj.value.to}`;
  }
  if (actionObj.type === 'projectCreated') {
    return `${username} created project : '${actionObj.value.title}' `;
  }
  if (actionObj.type === 'reviewsAdded') {
    return `${username} added Review' `;
  }
  if (actionObj.type === 'snapshotAdded') {
    return `${username} updated Snapshot connection' `;
  }
  if (actionObj.type === 'blogsAdded') {
    return `${username} Added Blogs' `;
  }
  if (actionObj.type === 'discussionAdded') {
    return `${username} created a new Discussion: ${actionObj.value.title}' `;
  }
  if (actionObj.type === 'taskAdded') {
    return `${username} created a new task: ${actionObj.value.title}' `;
  }
  if (actionObj.type === 'daoAccessUpdate') {
    return `${username} updated Access for DAO' `;
  }
  if (actionObj.type === 'projectCommonAccessUpdate') {
    return `${username} updated Access for Manage Project across DAO' `;
  }
  if (actionObj.type === 'taskCommonAccessUpdate') {
    return `${username} updated Access for Manage Task across DAO' `;
  }
  if (actionObj.type === 'viewCommonAccessUpdate') {
    return `${username} updated view Access for DAO' `;
  }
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
