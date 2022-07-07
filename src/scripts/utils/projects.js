export const getProjectStats = (project) => {
  let members = 0, comments = 0, progress = 0;
  for (let { status, items } of project.tasks) {
    for (let task of items) {
      members += task.members.length;
      comments += task.comments;
    }
    progress += items.length;
    if(status === "Done") {
      progress = +(items.length / progress * 100).toFixed(0)
    }
  }
  return { members, comments, progress };
};

export const countProjectProgress = (projects = []) => {
  const result = {};
  for (let { tasks } of projects) {
    for (let task of tasks) {
      result[task.status] = (result[task.status] || 0) + task.items.length;
    }
  }
  return result;
};
