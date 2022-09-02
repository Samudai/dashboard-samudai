import dayjs from 'dayjs';
import { IProject, ITask, TaskStatus } from 'types/Project';

const createStatuses = (): Record<TaskStatus, number> => {
  return {
    [TaskStatus.NOT_STARTED]: 0,
    [TaskStatus.IN_WORK]: 0,
    [TaskStatus.REVIEW]: 0,
    [TaskStatus.DONE]: 0,
  };
};

export class ProjectHelper {
  /* 
    GETTERS
  */

  // Sort all tasks by status and count.
  static countStatusAll(projects: IProject[]) {
    const statuses = createStatuses();

    for (let project of projects) {
      for (let { status } of project.tasks) {
        if (status in statuses) {
          statuses[status]++;
        }
      }
    }

    return statuses;
  }

  static countStatus(project: IProject) {
    const statuses = createStatuses();

    for (let { status } of project.tasks) {
      statuses[status]++;
    }

    return statuses;
  }

  // Get hours
  static getHours(project: IProject) {
    let hours = dayjs().diff(project.start_date, 'h');
    return hours < 0 ? 0 : hours;
  }

  // Get project progress
  static getProgress(project: IProject) {
    let tasks_length = project.tasks.length;
    let done_length = project.tasks.reduce(
      (sum, task) => (task.status === TaskStatus.DONE ? sum + 1 : sum),
      0
    );

    return (done_length * 100) / tasks_length;
  }

  // Concat all comments
  static getCommentsAll(project: IProject) {
    let comments: ITask['comments'] = [];

    for (let task of project.tasks) {
      comments = [...comments, ...task.comments];
    }

    return comments;
  }

  // Concat all contributors
  static getContributorsAll(project: IProject) {
    let contributors: ITask['contributors'] = [];

    for (let task of project.tasks) {
      contributors = [...contributors, ...task.contributors];
    }

    return contributors;
  }

  static countTasks(projects: IProject[]) {
    return projects.reduce((len, project) => len + project.tasks.length, 0);
  }

  // Get all attachments
  static getAttachmentsAll(project: IProject) {
    return project.tasks.reduce(
      (acc, task) => [...acc, ...task.attachments],
      [] as ITask['attachments']
    );
  }
}
