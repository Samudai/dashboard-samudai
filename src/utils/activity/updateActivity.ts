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
  sendActivityUpdate(payload, data.type, getExtras(data.type, data.extras));
};
