import { IProject, IUser, TaskStatus } from 'types/Project';
import dayjs from 'dayjs';

export const getProjectData = (project: IProject) => {
  let all_contributors: IUser[] = [];
  let all_comments: string[] = [];
  let total_tasks = 0;
  let progress = 0;
  let hours = 0;

  let status_group = {
    'To-Do': 0,
    'In Progress': 0,
    'On Approval': 0,
    'Done': 0,
  };

  for (let { comments, status, contributors } of project.tasks) {
    all_comments = [...all_comments, ...comments];
    all_contributors = [...all_contributors, ...contributors];
    total_tasks++;

    if (status === TaskStatus.NOT_STARTED) status_group['To-Do']++;
    else if (status === TaskStatus.IN_WORK) status_group['In Progress']++;
    else if (status === TaskStatus.REVIEW) status_group['On Approval']++;
    else status_group['Done']++;
  }

  progress = (status_group['Done'] / project.tasks.length) * 100;
  hours = dayjs().diff(project.start_date, 'h');

  return {
    all_contributors,
    all_comments,
    total_tasks,
    status_group,
    progress,
    hours
  };
};

export const getTotalProjectData = (projects: IProject[]) => {
  const status_group = {
    'To-Do': 0,
    'In Progress': 0,
    'On Approval': 0,
    'Done': 0,
  };

  for (let project of projects) {
    for (let { status } of project.tasks) {
      if (status === TaskStatus.NOT_STARTED) status_group['To-Do']++;
      else if (status === TaskStatus.IN_WORK) status_group['In Progress']++;
      else if (status === TaskStatus.REVIEW) status_group['On Approval']++;
      else status_group['Done']++;
    }
  }

  return {
    status_group,
  };
};