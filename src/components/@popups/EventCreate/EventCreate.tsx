import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import Select, { components } from 'react-select';
import Popup from '../components/Popup/Popup';
import PopupBox from '../components/PopupBox/PopupBox';
import PopupSubtitle from '../components/PopupSubtitle/PopupSubtitle';
import PopupTitle from '../components/PopupTitle/PopupTitle';
import { eventCreateStyles } from './eventCreate.styles';
import clsx from 'clsx';
import dayjs, { Dayjs } from 'dayjs';
import { mockup_users } from 'root/mockup/users';
import useInput from 'hooks/useInput';
import Button from 'ui/@buttons/Button/Button';
import CloseButton from 'ui/@buttons/Close/Close';
import Input from 'ui/@form/Input/Input';
import TextArea from 'ui/@form/TextArea/TextArea';
import DatePicker from 'ui/@form/date-picker/date-picker';
import Highlighter from 'ui/Highlighter/Highlighter';
import ClockIcon from 'ui/SVG/ClockIcon';
import Magnifier from 'ui/SVG/Magnifier';
import { gcalCreateEvent } from 'utils/calendar/googleCal';
import { toast } from 'utils/toast';
import { IUser } from 'utils/types/User';
import { getMemberId, textLengthFormatter } from 'utils/utils';
import { PopupShowProps } from '../types';
import styles from './EventCreate.module.scss';

const EventCreate: React.FC<PopupShowProps> = ({
  active,
  onClose,
  setGdata,
  contributor,
  googleData,
  setGoogleData,
}) => {
  const { daoid } = useParams();
  const [title, setTitle] = useInput('');
  const [location, setLocation] = useInput('');
  const [link, setLink] = useInput('');
  const [time, setTime] = useInput('02:00 - 03:00 PM');
  const [date, setDate] = useState<Dayjs | null>(dayjs());
  const [description, setDescription] = useInput<HTMLTextAreaElement>('');
  const [member, setMember] = useState('');
  const [memberList, setMemberList] = useState<IUser[]>([]);

  const handleAddItem = (user: IUser) => {
    setMemberList([...memberList, user]);
  };

  const handleRemoveItem = (user: IUser) => {
    setMemberList(memberList.filter((m) => m.id !== user.id));
  };

  const handleChange = (value: string) => {
    setMember(value);
  };

  const handleSubmit = async () => {
    try {
      const val = await gcalCreateEvent(
        contributor ? getMemberId() : daoid,
        [],
        !!link,
        title,
        dayjs().toISOString(),
        dayjs().toISOString(),
        location,
        description
      );
      console.log('new event', val);
      // setGdata?.();
      const res = {
        title: val.summary,
        date: dayjs(val.start.dateTime),
        time: `${dayjs(val.start.dateTime).format('HH:mm')}`,
        popup: {
          name: textLengthFormatter(val.summary, 15),
          scheduled_start_timestamp: dayjs(val.start.dateTime),
          scheduled_end_timestamp: dayjs(val.end.dateTime),
          id: val.id,
          link:
            val.conferenceData?.conferenceSolution?.name === 'Zoom Meeting'
              ? val.conferenceData?.entryPoints[0].uri
              : val.location || val.hangoutLink || '#',
          location: {
            entity_metadata: {
              location:
                val.conferenceData?.conferenceSolution?.name === 'Zoom Meeting'
                  ? val.conferenceData?.entryPoints[0].uri
                  : val.location || '',
              platform: val.conferenceData ? 'zoom' : 'google',
            },
          },
        },
      };
      console.log('new event', res);
      setGoogleData?.([res.popup, ...googleData]);
      onClose?.();
    } catch (err: any) {
      toast('Failure', 5000, 'Create event failed', 'err?.data?.message');
    }
  };

  const filterMembers = member.trim()
    ? mockup_users.filter((user) => {
        if (memberList.includes(user)) return false;
        if (user.fullname.toLowerCase().includes(member.toLowerCase())) return true;
        return false;
      })
    : [];

  return (
    <PopupBox className={styles.root} active={active} onClose={onClose}>
      <Popup className={styles.popup}>
        <PopupTitle
          icon="/img/icons/wall-clock.png"
          title={
            <>
              Create <strong>New</strong> Event
            </>
          }
        />
        <form className={styles.form}>
          <div className={styles.formField}>
            <PopupSubtitle text="Title" className={styles.formTitle} />
            <Input
              className={styles.input}
              value={title}
              placeholder="Event Title"
              onChange={setTitle}
            />
          </div>

          <div className={styles.formField}>
            <PopupSubtitle text="Description" className={styles.formTitle} />
            <TextArea
              className={styles.textarea}
              value={description}
              onChange={setDescription}
              placeholder="Event Description"
              cancelAutoHeight
            />
          </div>

          <div className={clsx(styles.formField, styles.formFieldRow)}>
            <div className={styles.col}>
              <PopupSubtitle text="Time" className={styles.formTitle} />
              <Input
                className={styles.input}
                value={time}
                controls={
                  <button type="button" className={styles.inputControl}>
                    <ClockIcon />
                  </button>
                }
                placeholder="Time"
                onChange={setTime}
                disabled
              />
            </div>
            <div className={styles.col}>
              <PopupSubtitle text="Date" className={styles.formTitle} />
              <DatePicker className={styles.input} value={date} onChange={setDate} />
            </div>
          </div>

          <div className={styles.formField}>
            <PopupSubtitle text="Location" className={styles.formTitle} />
            <Input
              className={styles.input}
              value={location}
              placeholder="Location..."
              onChange={setLocation}
            />
          </div>

          <div className={styles.formField}>
            <PopupSubtitle text="Link" className={styles.formTitle} />
            <Input
              className={styles.input}
              value={link}
              placeholder="Insert Link"
              onChange={setLink}
            />
          </div>

          <div className={styles.formField}>
            <PopupSubtitle text="To Invite" className={styles.formTitle} />
            <div className={styles.invite}>
              <Select
                value={null}
                options={filterMembers.map((u) => ({ ...u, value: u.fullname }))}
                inputValue={member}
                onInputChange={handleChange}
                onChange={(value) => handleAddItem(value as IUser)}
                classNamePrefix="rs"
                styles={eventCreateStyles}
                className={styles.selectRoot}
                formatOptionLabel={(user: IUser) => (
                  <div className={styles.selectContent}>
                    <div className={styles.selectImg}>
                      <img src={user.avatar} className="img-cover" alt="img" />
                    </div>
                    <p className={styles.selectName}>
                      <Highlighter search={member} text={user.fullname} />
                    </p>
                  </div>
                )}
                components={{
                  Control: ({ children, ...props }) => (
                    <components.Control {...props}>
                      <Magnifier className={styles.selectMagnifier} />
                      {children}
                    </components.Control>
                  ),
                }}
              />
            </div>
            <div className={styles.members}>
              <ul className={styles.membersList}>
                {memberList.map((member) => (
                  <li className={styles.membersItem}>
                    <div className={styles.membersImg}>
                      <img src={member.avatar} className="img-cover" alt="img" />
                    </div>
                    <p className={styles.membersId}>@{member.link}</p>
                    <CloseButton
                      onClick={() => handleRemoveItem(member)}
                      className={styles.membersClose}
                    />
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <Button className={styles.submit} onClick={handleSubmit}>
            <span>Create</span>
          </Button>
        </form>
      </Popup>
    </PopupBox>
  );
};

export default EventCreate;
