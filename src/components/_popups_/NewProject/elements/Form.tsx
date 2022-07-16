import React, { useState } from 'react';
import moment, { Moment } from 'moment';
import { MembersFetchData, ProjectCalendarButtonProps, ProjectData } from '../types';
import Search from '@ui/Search/Search';
import clsx from 'clsx';
import CalendarIcon from '@ui/SVG/CalendarIcon';
import Button from '@ui/Button/Button';
import NewProjectAttachments from './Attachments';
import NewProjectMembers from './MembersList';

const NewProjectCalendarButton: React.FC<ProjectCalendarButtonProps> = ({
  className,
  onClick,
}) => (
  <button type="button" className={clsx('new-project__calendar-btn', className)}>
    <CalendarIcon />
  </button>
);

const Form: React.FC = () => {
  const [attachments, setAttachments] = useState<File[]>([]);
  const [state, setState] = useState<ProjectData>({
    name: '',
    startDate: moment(),
    endDate: moment().add(1, 'day'),
    members: [],
  });

  const onChangeAttachments = (files: File[]) => {
    setAttachments(files);
  };
  const onChangeName = (ev: React.ChangeEvent<HTMLInputElement>) => {
    setState((prev) => ({ ...prev, name: ev.target.value }));
  };
  const onChangeStartDate = (value: Moment) => {
    setState((prev) => ({ ...prev, startDate: value }));
  };
  const onChangeEndDate = (value: Moment) => {
    setState((prev) => ({ ...prev, endDate: value }));
  };
  const onChangeMembers = (value: MembersFetchData[]) => {
    setState((prev) => ({ ...prev, members: value }));
  };

  const onSubmit = (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    // Rules
    const formData = new FormData();
    for(let file of attachments) {
      formData.append("files[]", file);
    }
    formData.append("data", state.name);
    formData.append("start_date", state.startDate.toString());
    formData.append("end_date", state.endDate.toString());
    formData.append("members", JSON.stringify(state.members));
  };

  return (
    <form className="new-project__form">
      <Search
        className="new-project__input-name"
        value={state.name}
        inputProps={{
          placeholder: 'Project Name',
          onChange: onChangeName,
        }}
      />
      <div className="new-project__dates">
        <Search
          className="new-project__input-date"
          value={state.startDate.format('DD MMM Y')}
          title="Start Date"
          inputProps={{
            disabled: true,
          }}
          controls={<NewProjectCalendarButton />}
        />
        <Search
          className="new-project__input-date"
          value={state.endDate.format('DD MMM Y')}
          title="End Date"
          inputProps={{
            disabled: true,
          }}
          controls={<NewProjectCalendarButton />}
        />
      </div>
      <h5 className="new-project__field-title">Team Members</h5>
      <NewProjectMembers 
        members={state.members}
        setMembers={onChangeMembers}
      />
      <h5 className="new-project__field-title">Attachments</h5>
      <NewProjectAttachments 
        attachments={attachments}
        setAttachments={onChangeAttachments}
      />
      <Button color="green" className="new-project__submit">
        <span>Create Project</span>
      </Button>
    </form>
  );
};

export default Form;
