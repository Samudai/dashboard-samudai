import { getColorClass } from './utils/findColorClass';
import clsx from 'clsx';
import { SkillData } from 'root/data/skills/types';
import './UserSkill.scss';

type UserSkillProps = {
  skill: SkillData;
  placeholder?: string;
} & React.DetailedHTMLProps<
  React.HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
>;

const UserSkill: React.FC<UserSkillProps> = ({
  className,
  skill,
  placeholder,
  ...props
}) => {
  const firstLetter = skill.name.slice(0, 1);
  return (
    <div {...props} className={clsx('ui-user-skill', className)}>
      <div className="ui-user-skill__container">
        {skill.type === 'custom' ? (
          <div
            className={clsx(
              'ui-user-skill__icon',
              '--custom-icon',
              getColorClass(firstLetter)
            )}
          >
            <span>{firstLetter}</span>
          </div>
        ) : (
          <div className="ui-user-skill__icon">
            <img src={skill.icon} alt="icon" />
          </div>
        )}
        <p className="ui-user-skill__name">
          {skill.name}
          {placeholder && <i>{" "}{placeholder}</i>}
        </p>
      </div>
    </div>
  );
};

export default UserSkill;
