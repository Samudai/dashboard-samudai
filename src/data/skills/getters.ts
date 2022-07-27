import { SkillData } from 'root/data/skills/types';
import data from './data';

export function getSkillByName(name: string) {
  return (
    data.find((skill) => skill.name.toLowerCase() === name.toLowerCase()) ||
    null
  );
}

export function getSkillsByName(names: string[]) {
  const res: SkillData[] = [];
  for (let name of names) {
    const skill = getSkillByName(name);
    if (skill !== null) {
      res.push(skill);
    }
  }
  return res;
}

export function getSkillsByType(type: string, exclude?: string[]) {
  return data.filter((skill) => {
    if (skill.type !== type) {
      return false;
    }
    if (exclude && exclude.includes(skill.name)) {
      return false;
    }
    return true;
  });
}
