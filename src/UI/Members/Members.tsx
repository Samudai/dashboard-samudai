import clsx from 'clsx';
import './Members.scss';

interface MembersProps {
  className?: string;
  users: string[];
  max?: number;
  hideMore?: boolean;
}

const Members: React.FC<MembersProps> = ({ className, users = [],  max = 4, hideMore }) => {
  let diff = Math.max(0, users.length - max);

  return (
    <div className={clsx("members", className)}>
      <ul className="members__list" data-role="list">
        {users.slice(0, max).map((user, id) => (
          <li className="members__item" key={id} data-role="item">
            <img src={user} alt="user" />
          </li>
        ))}
      </ul>
      {diff > 0 && !hideMore && (
        <button className="members__item members__more" data-role="more">
          <span>+{diff}</span>
        </button>
      )}
    </div>
  );
}

export default Members;