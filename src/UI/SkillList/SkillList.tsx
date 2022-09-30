import clsx from 'clsx';
import { ISkill } from 'utils/types/User';
import UserSkill from 'ui/UserSkill/UserSkill';
import styles from './SkillList.module.scss';

interface SkillListProps {
  className?: string;
  skills: ISkill[];
}

const SkillList: React.FC<SkillListProps> = ({ skills, className }) => {
  return (
    <div className={clsx(styles.root, className)}>
      <ul className={styles.list}>
        {skills.map((skill) => (
          <li className={styles.item} key={skill.id}>
            {/* <UserSkill skill={skill} /> */}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SkillList;
