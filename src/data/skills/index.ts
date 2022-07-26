export interface SkillData {
  id: number;
  type: string;
  name: string;
  icon: string;
}

const data: SkillData[] = [
  { id: 0, type: "tech", name: 'Adobe Illustration', icon: require('/img/illustrator.svg') },
  { id: 1, type: "tech", name: 'Sketch', icon: require('/img/sketch.svg') },
  { id: 2, type: "tech", name: 'Figma', icon: require('/img/figma.svg') },
  { id: 3, type: "tech", name: 'Photoshop', icon: require('/img/photoshop.svg') },
  { id: 4, type: "tech", name: 'Adobe Xd', icon: require('/img/adobeXd.svg') },
  { id: 5, type: "skill", name: 'Product Design', icon: require('/img/product.svg') },
  { id: 6, type: "skill", name: 'Design systems', icon: require('/img/systems.svg') },
  { id: 7, type: "skill", name: 'UI Design', icon: require('/img/ui.svg') },
  { id: 8, type: "skill", name: 'User Flow', icon: require('/img/user_flow.svg') },
  { id: 9, type: "skill", name: 'User Research', icon: require('/img/user_research.svg') },
];

export default data;
