import React from 'react';
import { useSelector } from 'react-redux';
import { getUserState } from '@/store/selectors';
import Block from '@components/Block/Block';
import JobItem from '@components/JobItem/JobItem';
import './SavedJobs.scss';

const SavedJobs = (props) => {
  const { jobs } = useSelector(getUserState);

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
