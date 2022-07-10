interface TabsObject {
  name: string; 
  id: number; 
}

export const tabs: TabsObject[] = [
  { name: 'Additional details', id: 0 },
  { name: 'About', id: 1 },
  { name: 'Groups', id: 2 },
];

export const isSameTab = (tab1: TabsObject, tab2: TabsObject) => {
  return tab1.id === tab2.id;
};
