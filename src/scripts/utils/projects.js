export const sliceProjectItems = (projects, count = 0) => {
  let items = [];
  for (let { tasks } of projects) {
    for (let task of tasks) {
      if (/((Not Started)|(Done))/.test(task.status)) continue;
      for (let item of task.items) {
        if (count > 0 && items.length === count) {
          return items;
        }
        items.push(item);
      }
    }
  }
  return items;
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
