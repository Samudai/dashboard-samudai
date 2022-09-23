import UserSkill from "ui/UserSkill/UserSkill";
import { SkillHelper } from "utils/helpers/SkillHelper";

interface SetupSkillsSelectedType {
  skills: string[];
  onRemoveSkill: (name: string) => void;
}
const SetupSkillsSelected: React.FC<SetupSkillsSelectedType> = ({
  skills,
  onRemoveSkill
}) => {
  return (
    <div className="setup-skills__skills-selected">
      <ul className="setup-skills__skills-list">
        {skills.map(s => SkillHelper.create(s)).map((skill) => (
          <UserSkill 
            skill={skill}
            className="setup-skills__skills-item"
            onClick={() => onRemoveSkill(skill.name)}
            key={skill.name}
          />
        ))}
      </ul>
    </div>
  );
}

export default SetupSkillsSelected;
