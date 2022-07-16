import React, { useEffect, useState } from 'react';
import clsx from 'clsx';
import axios from 'axios';
import { MembersFetchData, MembersProps } from '../types';
import Button from '@ui/Button/Button';
import Members from '@ui/Members/Members';
import Search from '@ui/Search/Search';
import PlusIcon from '@ui/SVG/PlusIcon';
import MarkIcon from '@ui/SVG/MarkIcon';
import useDelayedSearch from '@hooks/useDelayedSearch';
import './MembersList.scss';

const MembersList: React.FC<MembersProps> = ({ members, setMembers }) => {
  const [memberValue, setMemberValue] = useState<string>('');
  const [candidats, setCandidats] = useState<MembersFetchData[]>([]);
  const [invite, setInvite] = useState<boolean>(false);
  const [activeHint, setActiveHint] = useState<boolean>(true);
  const debouncedSearch = useDelayedSearch<string>(searchCandidats, 300);

  async function searchCandidats(query: string) {
    const { data } = await axios.get<MembersFetchData[]>('./mockup/users.json');
    setCandidats(data.filter((user) => user.name.toLowerCase().includes(query.toLowerCase())));
  }

  const onChangeMemberValue = (ev: React.ChangeEvent<HTMLInputElement>) => {
    let { value } = ev.target;
    setMemberValue(value);
    if (value) {
      debouncedSearch(value);
    } else if (!value && candidats.length) {
      setCandidats([]);
    }
  };

  const toggleInvite = () => {
    const state = !invite;
    if (!state) {
      setMemberValue('');
      setCandidats([]);
    }
    setInvite(state);
  };

  const toggleMember = (u: MembersFetchData) => {
    let exist = members.find((m) => m.id === u.id);
    if (exist) {
      setMembers(members.filter((m) => m.id !== u.id));
    } else {
      setMembers([...members, u]);
    }
  };

  const onClickOutWindow = (event: MouseEvent) => {
    const target = event.target as Element;
    if (!target.closest('[data-members-box]')) {
      setActiveHint(false);
    }
  };

  useEffect(() => {
    window.addEventListener('click', onClickOutWindow);
    return () => window.removeEventListener('click', onClickOutWindow);
  }, [invite, activeHint]);

  return (
    <div className="new-project__members">
      <div className="new-project__members-box">
        <Members users={members.map((m) => m.img)} />
        <Button color="orange" onClick={toggleInvite}>
          <PlusIcon />
          <span>Invite</span>
        </Button>
      </div>
      {invite && (
        <div className="new-project__invite" data-members-box>
          <Search
            value={memberValue}
            inputProps={{
              onChange: onChangeMemberValue,
              onClick: () => setActiveHint(true),
              placeholder: 'User name',
            }}
          />
          {activeHint && (
            <div className="new-project__candidats">
              <ul className="new-project__candidats-list blue-scrollbar">
                {candidats.map((user) => {
                  let regex = new RegExp(memberValue, 'i');
                  let test = regex.test(user.name);
                  if(!test) {
                    return null;
                  }                  
                  let active = members.find(m => m.id === user.id)
                  let partsName = user.name.split(regex);
                  let length = partsName.length - 1;

                  return(
                    <li
                      className={clsx('new-project__candidats-item', { active })}
                      key={user.id}
                      onClick={() => toggleMember(user)}
                    >
                      <img src={user.img} alt="img" className="new-project__candidats-img" />
                      <p className="new-project__candidats-name">
                        {partsName.map((part, id) => (
                          <React.Fragment>
                            {part}
                            {length !== id && <strong>{memberValue}</strong>}
                          </React.Fragment>
                        ))}
                      </p>
                      <div className="new-project__candidats-toggle">
                        <MarkIcon />
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default MembersList;
