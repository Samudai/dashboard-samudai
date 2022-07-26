import data from './data';

export function getSkills () {
  return data.filter(skill => skill.type === "skill");
}
export function getTechSkills () {
  return data.filter(skill => skill.type === "tech");
}