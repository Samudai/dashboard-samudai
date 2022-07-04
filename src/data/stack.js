const skills = [
  { id: 0, name: 'Product Design', icon: './img/skills/product.svg' },
  { id: 1, name: 'Design systems', icon: './img/skills/systems.svg' },
  { id: 2, name: 'UI Design', icon: './img/skills/ui.svg' },
  { id: 3, name: 'User Flow', icon: './img/skills/user_flow.svg' },
  { id: 4, name: 'User Research', icon: './img/skills/user_research.svg' },
  { id: 5, name: 'Adobe Illustration', icon: './img/skills/illustrator.svg' },
  { id: 6, name: 'Sketch', icon: './img/skills/sketch.svg' },
  { id: 7, name: 'Figma', icon: './img/skills/figma.svg' },
  { id: 8, name: 'Photoshop', icon: './img/skills/photoshop.svg' },
  { id: 9, name: 'Adobe Xd', icon: './img/skills/adobeXd.svg' },
]

function getSkillItem(id) {
  return skills.find((item) => item.id === +id) || null;
}

export { skills, getSkillItem };
