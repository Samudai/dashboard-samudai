import UserSkill from "ui/UserSkill/UserSkill";
import { SkillHelper } from "utils/helpers/SkillHelper";
import { getSkillsByName } from 'root/data/skills/getters';

interface SetupSkillsSelectedType {
  skills: string[];
  onRemoveSkill: (name: string) => void;
}
const SetupSkillsSelected: React.FC<SetupSkillsSelectedType> = ({
  skills,
  onRemoveSkill,
}) => {
  return (
    <div className="setup-skills__skills-selected">
      <ul className="setup-skills__skills-list">
        {skills.map((skill) => (
          <UserSkill
            skill={skill}
            className="setup-skills__skills-item"
            onClick={() => onRemoveSkill(skill)}
            key={skill}
          />
        ))}
      </ul>
    </div>
  );
};

export default SetupSkillsSelected;
