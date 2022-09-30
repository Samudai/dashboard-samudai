import { getColorClass } from './utils/findColorClass';
import clsx from 'clsx';
import { ISkill } from 'utils/types/User';
import './UserSkill.scss';


type UserSkillProps = {
  skill: string;
  placeholder?: string;
} & React.DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

const UserSkill: React.FC<UserSkillProps> = ({
  className,
  skill,
  placeholder,
  ...props
}) => {
  const firstLetter = skill.slice(0, 1);
  return (
    <div {...props} className={clsx('ui-user-skill', className)}>
      <div className="ui-user-skill__container" data-role="us-container">
        {
          <div
            className={clsx(
              'ui-user-skill__icon',
              '--custom-icon',
              getColorClass(firstLetter)
            )}
          >
            <span>{firstLetter}</span>
          </div>
        }
        {/* {skill.icon !== null && (
          <div className="ui-user-skill__icon">
            <img src={''} alt="icon" />
          </div>
        )} */}
        <p className="ui-user-skill__name">
          {skill}
          {placeholder && <i> {placeholder}</i>}
        </p>
      </div>
    </div>
  );
};

export default UserSkill;
