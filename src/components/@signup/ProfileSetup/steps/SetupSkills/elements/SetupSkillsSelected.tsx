import UserSkill from 'ui/UserSkill/UserSkill';
import { SkillHelper } from 'utils/helpers/SkillHelper';

interface SetupSkillsSelectedType {
  skills: string[];
  onRemoveSkill: (name: string) => void;
}
const SetupSkillsSelected: React.FC<SetupSkillsSelectedType> = ({
  skills,
  onRemoveSkill,
}) => {
  return (
    <div className="setup-skills__skills-selected" style={{ border: '2px solid orange' }}>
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
