export const tabs = [
  { name: 'Additional details', id: 0 },
  { name: 'About', id: 1 },
  { name: 'Groups', id: 2 },
];

export const isSameTab = (tab1, tab2) => {
  return tab1.id === tab2.id;
};
