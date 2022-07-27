export interface SkillObjectDefault {
  type: "tech" | "skill";
  name: string;
  icon: string;
}
export interface SkillObjectCustom {
  type: "custom";
  name: string;
  icon: null;
}
export type SkillData = SkillObjectDefault | SkillObjectCustom;