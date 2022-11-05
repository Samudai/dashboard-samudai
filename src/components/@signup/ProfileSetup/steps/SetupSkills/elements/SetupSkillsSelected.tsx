import UserSkill from 'ui/UserSkill/UserSkill';
import { SkillHelper } from 'utils/helpers/SkillHelper';

interface SetupSkillsSelectedType {
  skills: string[];
  onRemoveSkill: (name: string) => void;
  hideCross?: boolean;
}
const SetupSkillsSelected: React.FC<SetupSkillsSelectedType> = ({
  skills,
  onRemoveSkill,
  hideCross,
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
            hideCross={hideCross}
          />
        ))}
      </ul>
    </div>
  );
};

export default SetupSkillsSelected;
