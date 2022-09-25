import { getColorClass } from './utils/findColorClass';
import clsx from 'clsx';
import { ISkill } from 'utils/types/User';
import './UserSkill.scss';

type UserSkillProps = {
  skill: ISkill;
  placeholder?: string;
} & React.DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

const UserSkill: React.FC<UserSkillProps> = ({
  className,
  skill,
  placeholder,
  ...props
}) => {
  const firstLetter = skill.name.slice(0, 1);
  return (
    <div {...props} className={clsx('ui-user-skill', className)}>
      <div className="ui-user-skill__container" data-role="us-container">
        {skill.icon === null && (
          <div
            className={clsx(
              'ui-user-skill__icon',
              '--custom-icon',
              getColorClass(firstLetter)
            )}
          >
            <span>{firstLetter}</span>
          </div>
        )}
        {skill.icon !== null && (
          <div className="ui-user-skill__icon">
            <img src={skill.icon} alt="icon" />
          </div>
        )}
        <p className="ui-user-skill__name">
          {skill.name}
          {placeholder && <i> {placeholder}</i>}
        </p>
      </div>
    </div>
  );
};

export default UserSkill;
