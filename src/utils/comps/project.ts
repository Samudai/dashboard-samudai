import { Project } from '@store/features/projects/projectsTypes';
import { DraggableLocation } from 'react-beautiful-dnd';

export const getProjectStats = (project: Project) => {
  let members: string[] = [],
    comments = 0,
    progress = 0;
  for (let { status, items } of project.tasks) {
    for (let task of items) {
      members.push(...task.members);
      comments += task.comments;
    }
    progress += items.length;
    if (status === 'Done') {
      progress = +((items.length / progress) * 100).toFixed(0);
    }
  }
  return { members, comments, progress };
};

export const countProjectStatuses = (projects: Project[] = []) => {
  const result = {
    'Not Started': 0,
    'In Work': 0,
    Review: 0,
    Done: 0,
  };
  for (let { tasks } of projects) {
    for (let task of tasks) {
      result[task.status] += task.items.length;
    }
  }
  return result;
};

export function replaceCards(
  project: Project,
  source: DraggableLocation,
  destination: DraggableLocation,
) {
  project = JSON.parse(JSON.stringify(project));
  let destGroup = project.tasks.find(tasks => tasks.status === destination.droppableId);
  let srcGroup = project.tasks.find(tasks => tasks.status === source.droppableId);
  if(destGroup && srcGroup) {
    let [element] = srcGroup.items.splice(source.index, 1);
    destGroup.items.splice(destination.index, 0, element);
  }
  return project;
}