import { Dayjs } from 'dayjs';
import { IProject } from 'root/@types/Project';
import styles from '../styles/Months.module.scss';

interface MonthsProps {
  projects: IProject[];
  month: Dayjs;
}

const Months: React.FC<MonthsProps> = (props) => {
  return <div>Days Component</div>;
};

export default Months;
