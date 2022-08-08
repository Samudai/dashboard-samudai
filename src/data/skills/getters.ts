import { ISkill } from 'types/User';
import data from './data';

export function getSkillByName(name: string) {
  return (
    data.find((skill) => skill.name.toLowerCase() === name.toLowerCase()) ||
    null
  );
}

export function createCustomSkill(name: string): ISkill {
  return {
    id: Date.now(),
    icon: null,
    name,
  }
}

export function getSkillsByName(names: string[]): ISkill[] {
  return names.map(name => {
    const skill = getSkillByName(name);
    if(skill === null) {
      return createCustomSkill(name);
    }
    return skill;
  })
}