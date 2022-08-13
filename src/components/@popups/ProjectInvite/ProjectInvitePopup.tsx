import useDelayedSearch from "hooks/useDelayedSearch";
import { useTypedDispatch } from "hooks/useStore";
import { useState } from "react";
import { toggleProjectInvite } from "store/features/popup/slice";
import Button from "ui/Button/Button";
import Checkbox from "ui/Checkbox/Checkbox";
import Highlighter from "ui/Highlighter/Highlighter";
import Input from "ui/Search/Input";
import SelectBody from "ui/SelectBody/SelectBody";
import { includeValue } from "utils/use";
import Popup from "../components/Popup/Popup";
import PopupTitle from "../components/PopupTitle/PopupTitle";
import data from "./data";

interface iUser {
  name: string;
  img: string;
}
const ProjectInvitePopup: React.FC = (props) => {
  const dispatch = useTypedDispatch();
  const [value, setValue] = useState<string>('');
  const [activeSelect, setActiveSelect] = useState<boolean>(false);
  const [candidats, setCandidats] = useState<iUser[]>([]);
  const [inviteList, setInviteList] = useState<iUser[]>([]);
  const delayedSearch = useDelayedSearch<string>(searchCandidats, 200);

  function searchCandidats (value: string) {
    const cands = data.filter(u => includeValue(u.name, value));
    setCandidats(cands);
    if(cands.length > 0) setActiveSelect(true);
  };

  const onClosePopup = () => {
    dispatch(toggleProjectInvite(false));
  };

  const onHideSelect = () => {
    setActiveSelect(false);
  };

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
    delayedSearch(e.target.value.trim());
  };

  const onSubmit = () => {};

  const onInvite = (value: iUser) => {
    if (inviteList.includes(value)) {
      setInviteList(inviteList.filter((u) => u.name !== value.name));
    } else {
      setInviteList([...inviteList, value]);
    }
  };

  return (
    <Popup className="project-invite" onClose={onClosePopup}>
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
            onChange,
          }}
        />
        <SelectBody
          className="project-invite__select"
          active={activeSelect && candidats.length > 0}
          maxShow={3}
          onClickOut={onHideSelect}
        >
          {candidats.map((user, id) => (
            <SelectBody.Item
              key={id}
              className="project-invite__select-item"
              onClick={() => onInvite(user)}
            >
              <div className="project-invite__select-wrapper">
                <div className="project-invite__select-user">
                  <div className="project-invite__select-img">
                    <img src={user.img} alt="img" />
                  </div>
                  <p className="project-invite__select-name">
                    <Highlighter 
                      search={value}
                      text={user.name}
                    />
                  </p>
                </div>
                <Checkbox
                  className="project-invite__select-checkbox"
                  active={!!inviteList.find((u) => u.name === user.name)}
                  onClick={onInvite}
                  value={user}
                  variant="outlined"
                />
              </div>
            </SelectBody.Item>
          ))}
        </SelectBody>
      </div>
      <Button className="project-invite__btn" onClick={onSubmit}>
        <span>Invite</span>
      </Button>
    </Popup>
  );
};

export default ProjectInvitePopup;
