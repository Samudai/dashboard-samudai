export const countTotalProjects = (projects) => {
  return projects.reduce((sum, project) => {
    return sum + project.items.length;
  }, 0);
};

export const sliceProjectItems = (projects, count) => {
  let items = [];
  for (let project of projects) {
    for (let item of project.items) {
      if (items.length === count) {
        return items;
      }
      items.push(item);
    }
  }
  return items;
};
