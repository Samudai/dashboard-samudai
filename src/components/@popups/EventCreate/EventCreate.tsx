import React, { useState } from 'react';
import Popup from '../components/Popup/Popup';
import PopupBox from '../components/PopupBox/PopupBox';
import PopupSubtitle from '../components/PopupSubtitle/PopupSubtitle';
import PopupTitle from '../components/PopupTitle/PopupTitle';
import clsx from 'clsx';
import { selectPopups, toggleEventCreate } from 'store/features/popup/slice';
import useInput from 'hooks/useInput';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import Button from 'ui/Button/Button';
import CloseButton from 'ui/CloseButton/CloseButton';
import Highlighter from 'ui/Highlighter/Highlighter';
import CalendarIcon from 'ui/SVG/CalendarIcon';
import ClockIcon from 'ui/SVG/ClockIcon';
import Magnifier from 'ui/SVG/Magnifier';
import Input from 'ui/Search/Input';
import Select from 'ui/Select/Select';
import TextArea from 'ui/TextArea/TextArea';
import tempUsers, { EventUserData } from './data';
import styles from './EventCreate.module.scss';

const EventCreate: React.FC = (props) => {
  const [title, setTitle] = useInput('');
  const [location, setLocation] = useInput('');
  const [link, setLink] = useInput('');
  const [time, setTime] = useInput('02:00 - 03:00 PM');
  const [date, setDate] = useInput('12 Jan 2022');
  const [description, setDescription] = useInput<HTMLTextAreaElement>('');
  const [member, setMember] = useInput('');
  const [memberList, setMemberList] = useState<EventUserData[]>([]);
  const [selectActive, setSelectActive] = useState<boolean>(false);

  const { eventCreate } = useTypedSelector(selectPopups);
  const dispatch = useTypedDispatch();

  const handleClose = () => {
    dispatch(toggleEventCreate(false));
  };

  const handleAddItem = (user: EventUserData) => {
    setMemberList([...memberList, user]);
  };

  const handleRemoveItem = (user: EventUserData) => {
    setMemberList(memberList.filter((m) => m.id !== user.id));
  };

  const handleOpenSelect = () => {
    setSelectActive(true);
  };

  const handleCloseSelect = () => {
    setSelectActive(false);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  const filterMembers = member.trim()
    ? tempUsers.filter((user) => {
        if (memberList.includes(user)) return false;
        if (user.name.toLowerCase().includes(member.toLowerCase())) return true;
        return false;
      })
    : [];

  return (
    <PopupBox className={styles.root} active={eventCreate} onClose={handleClose}>
      <Popup className={styles.popup}>
        <PopupTitle
          icon="/img/icons/wall-clock.png"
          title={
            <>
              Create <strong>New</strong> Event
            </>
          }
        />
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.formField}>
            <PopupSubtitle text="Title" className={styles.formTitle} />
            <Input
              className={styles.input}
              value={title}
              inputProps={{
                placeholder: 'Event Title',
                onChange: setTitle,
              }}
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
                inputProps={{
                  placeholder: 'Time',
                  onChange: setTime,
                  disabled: true,
                }}
              />
            </div>
            <div className={styles.col}>
              <PopupSubtitle text="Date" className={styles.formTitle} />
              <Input
                className={styles.input}
                value={date}
                controls={
                  <button type="button" className={styles.inputControl}>
                    <CalendarIcon />
                  </button>
                }
                inputProps={{
                  placeholder: 'Date',
                  onChange: setDate,
                  disabled: true,
                }}
              />
            </div>
          </div>

          <div className={styles.formField}>
            <PopupSubtitle text="Location" className={styles.formTitle} />
            <Input
              className={styles.input}
              value={location}
              inputProps={{
                placeholder: 'Location...',
                onChange: setLocation,
              }}
            />
          </div>

          <div className={styles.formField}>
            <PopupSubtitle text="Link" className={styles.formTitle} />
            <Input
              className={styles.input}
              value={link}
              inputProps={{
                placeholder: 'Insert Link',
                onChange: setLink,
              }}
            />
          </div>

          <div className={styles.formField}>
            <PopupSubtitle text="To Invite" className={styles.formTitle} />
            <div className={styles.invite}>
              <Input
                className={styles.input}
                value={member}
                icon={<Magnifier className={styles.magnifier} />}
                inputProps={{
                  placeholder: 'Invite members',
                  onChange: setMember,
                  onFocus: handleOpenSelect,
                  onBlur: handleCloseSelect,
                }}
              />
              <Select.List
                className={styles.select}
                maxShow={3}
                active={selectActive && filterMembers.length > 0}
              >
                {filterMembers.map((user, id) => (
                  <Select.Item
                    className={styles.selectItem}
                    key={id}
                    onClick={() => handleAddItem(user)}
                  >
                    <div className={styles.selectContent}>
                      <div className={styles.selectImg}>
                        <img src={user.avatar} className="img-cover" alt="img" />
                      </div>
                      <p className={styles.selectName}>
                        <Highlighter search={member} text={user.name} />
                      </p>
                    </div>
                  </Select.Item>
                ))}
              </Select.List>
            </div>
            <div className={styles.members}>
              <ul className={styles.membersList}>
                {memberList.map((member) => (
                  <li className={styles.membersItem}>
                    <div className={styles.membersImg}>
                      <img src={member.avatar} className="img-cover" alt="img" />
                    </div>
                    <p className={styles.membersId}>@{member.id}</p>
                    <CloseButton
                      onClick={() => handleRemoveItem(member)}
                      className={styles.membersClose}
                    />
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <Button type="submit" className={styles.submit}>
            <span>Create</span>
          </Button>
        </form>
      </Popup>
    </PopupBox>
  );
};

export default EventCreate;
