import { selectUserData } from 'store/features/user/slice';
import { useTypedSelector } from 'hooks/useStore';
import Block from 'components/Block/Block';
import './SavedJobs.scss';
import SavedJobsCard from './SavedJobsCard';

const SavedJobs: React.FC = () => {
  const data = useTypedSelector(selectUserData);

  return (
    <Block className="saved-jobs">
      <Block.Header>
        <Block.Title>Saved Jobs</Block.Title>
        <Block.Link />
      </Block.Header>
      <Block.Scrollable className="saved-jobs__content">
        <ul className="saved-jobs__list">
          {data?.jobs.map(job => (
            <SavedJobsCard 
              key={job.id}
              {...job}
            />
          ))}
        </ul>
      </Block.Scrollable>
    </Block>
  );
};

export default SavedJobs;
