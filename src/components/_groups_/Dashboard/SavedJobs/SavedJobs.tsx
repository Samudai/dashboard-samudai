import Block from '@components/Block/Block';
import JobItem from '@components/JobItem/JobItem';
import { useTypedSelector } from '@hooks/useStore';
import { selectUserJobs } from '@store/features/user/userSlice';
import './SavedJobs.scss';

const SavedJobs: React.FC = () => {
  const jobs = useTypedSelector(selectUserJobs);

  return (
    <Block className="saved-jobs">
      <Block.Header>
        <Block.Title>Saved Jobs</Block.Title>
      </Block.Header>
      <Block.Scrollable className="saved-jobs__list" component="ul">
        {jobs.map((job) => (
          <JobItem {...job} saved key={job.id} />
        ))}
      </Block.Scrollable>
    </Block>
  );
};

export default SavedJobs;
