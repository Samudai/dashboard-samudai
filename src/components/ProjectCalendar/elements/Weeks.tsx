import { Dayjs } from 'dayjs';
import { IProject } from 'root/@types/Project';
import styles from '../styles/Weeks.module.scss';

interface WeeksProps {
  projects: IProject[];
  month: Dayjs;
}

const Weeks: React.FC<WeeksProps> = (props) => {
  return <div>Days Component</div>;
};

export default Weeks;
