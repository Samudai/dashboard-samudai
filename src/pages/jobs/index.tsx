import Header from 'components/Header/Header';
import styles from './jobs.module.scss';

interface JobsProps {

}

const Jobs: React.FC<JobsProps> = (props) => {
  return (
    <div className={styles.root}>
      <Header hello />
    </div>
  );
}

export default Jobs;