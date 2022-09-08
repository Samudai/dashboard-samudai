import React, { useState } from 'react';
import Popup from '../components/Popup/Popup';
import PopupTitle from '../components/PopupTitle/PopupTitle';
import { IUser } from 'types/User';
import useDelayedSearch from 'hooks/useDelayedSearch';
import Button from 'ui/@buttons/Button/Button';
import Checkbox from 'ui/@form/Checkbox/Checkbox';
import Highlighter from 'ui/Highlighter/Highlighter';
import Input from 'ui/@form/Input/Input';
import Select from 'ui/@form/Select/Select';
import { includeValue } from 'utils/use';
import './ProjectInvite.scss';
import { mockup_users } from 'root/mockup/users';

const ProjectInvite: React.FC = () => {
  const [value, setValue] = useState<string>('');
  const [activeSelect, setActiveSelect] = useState<boolean>(false);
  const [candidats, setCandidats] = useState<IUser[]>([]);
  const [inviteList, setInviteList] = useState<IUser[]>([]);
  const delayedSearch = useDelayedSearch<string>(searchCandidats, 200);

  function searchCandidats(value: string) {
    const cands = mockup_users.filter((u) => includeValue(u.fullname, value));
    setCandidats(cands);
    if (cands.length > 0) setActiveSelect(true);
  }
  const handleHideSelect = () => {
    setActiveSelect(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
    delayedSearch(e.target.value.trim());
  };

  const handleSubmit = () => {};

  const onInvite = (value: IUser) => {
    if (inviteList.includes(value)) {
      setInviteList(inviteList.filter((u) => u.fullname !== value.fullname));
    } else {
      setInviteList([...inviteList, value]);
    }
  };

  return (
    <Popup className="project-invite">
      <PopupTitle
        className="project-invite__title"
        icon="/img/icons/woman-wave.png"
        title="Who do you want to invite?"
      />
      <div className="project-invite__invite">
        <Input
          className="project-invite__input"
          value={value}
          inputProps={{
            placeholder: 'Invite a member',
            onChange: handleChange,
          }}
        />
        <Select.List
          className="project-invite__select"
          active={activeSelect && candidats.length > 0}
          maxShow={3}
          onClickOutside={handleHideSelect}
        >
          {candidats.map((user, id) => (
            <Select.Item
              key={id}
              className="project-invite__select-item"
              onClick={() => onInvite(user)}
            >
              <div className="project-invite__select-wrapper">
                <div className="project-invite__select-user">
                  <div className="project-invite__select-img">
                    <img src={user.avatar} alt="img" />
                  </div>
                  <p className="project-invite__select-name">
                    <Highlighter search={value} text={user.fullname} />
                  </p>
                </div>
                <Checkbox
                  className="project-invite__select-checkbox"
                  active={!!inviteList.find((u) => u.fullname === user.fullname)}
                  onClick={onInvite}
                  value={user}
                  variant="outlined"
                />
              </div>
            </Select.Item>
          ))}
        </Select.List>
      </div>
      <Button className="project-invite__btn" onClick={handleSubmit}>
        <span>Invite</span>
      </Button>
    </Popup>
  );
};

export default ProjectInvite;
