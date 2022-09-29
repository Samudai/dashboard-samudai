import {
  Project,
  ProjectResponse,
  Task,
  TaskResponse,
} from '@samudai_xyz/gateway-consumer-types';

export interface addProjectsByMemberResponse {
  data: Project;
  message: string;
  error?: string;
}

export interface getProjectByMemberIdResponse {
  data: ProjectResponse[];
  message: string;
  error?: string;
}

export interface getProjectByMemberIdQRequest {
  member_id: string;
  daos: dao[];
}

interface dao {
  dao_id: string;
  roles: string[];
}

export interface getProjectByIdResponse {
  data: {
    project: ProjectResponse;
    projectAccess: null | string;
  };
  message: string;
  error?: string;
}

export interface getTasksByProjectIdResponse {
  data?: TaskResponse[];
  message: string;
  error?: string;
}
export interface getTaskByTaskIdResponse {
  data?: TaskResponse;
  message: string;
  error?: string;
}

export interface createTaskRequest {
  task: {
    project_id: string;
    title: string;
    description: string;
    col?: number;
    created_by: string;
    position?: number;
    poc_member_id: string;
  };
}

export interface importNotionRequest {
  member_id: string;
  database_id: string;
  dao_id: string;
  department: string;
  notion_property: string;
  property: { field: string; value: string }[];
}
export interface createTaskResponse {
  message: string;
  data?: {
    task_id: string;
  };
  error?: string;
}

export interface addCommentRequest {
  comment: {
    link_id: string;
    body: string;
    author: string;
    type: 'task' | 'project';
  };
}

export interface getNotionDatabaseResponse {
  data?: {
    id: string;
    name: string;
  }[];
  message: string;
  error?: string;
}

export interface IGetNotionProperties {
  message: string;
  data?: NotionProperty[];
  error?: string;
}

export interface NotionProperty {
  id: string;
  type: string;
  name: string;
  select?: {
    options: {
      id: string;
      name: string;
      color: string;
    }[];
  };
}

export interface getDepartmentByDaoIdResponse {
  message: string;
  data?: {
    department_id: string;
    dao_id: string;
    name: string;
    created_at: string;
  }[];
  error?: string;
}
