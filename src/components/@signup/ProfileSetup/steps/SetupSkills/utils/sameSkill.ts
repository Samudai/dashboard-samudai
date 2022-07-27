import { getSkillByName } from 'root/data/skills/getters';

export function sameSkill(name: string) {
  return !!getSkillByName(name.trim());
}