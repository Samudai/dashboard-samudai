import { Dispatch, SetStateAction, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import SetupSkillsSelected from './elements/SetupSkillsSelected';
// import { RequestType } from '../../../../../../utils/activity/sendActivityUpdate';
import { ActivityEnums } from '@samudai_xyz/gateway-consumer-types';
import clsx from 'clsx';
import { selectActiveDao } from 'store/features/common/slice';
import {
  useAddReviewsMutation,
  useAddUserReviewsMutation,
} from 'store/services/Dashboard/dashboard';
import { useUpdateSkillsMutation } from 'store/services/userProfile/userProfile';
import useInput from 'hooks/useInput';
import { useTypedSelector } from 'hooks/useStore';
import Popup from 'components/@popups/components/Popup/Popup';
import PopupSubtitle from 'components/@popups/components/PopupSubtitle/PopupSubtitle';
import PopupTitle from 'components/@popups/components/PopupTitle/PopupTitle';
import Button from 'ui/@buttons/Button/Button';
import Input from 'ui/@form/Input/Input';
import InputStars from 'ui/@form/InputStars/InputStars';
import TextArea from 'ui/@form/TextArea/TextArea';
import { updateActivity } from 'utils/activity/updateActivity';
import { toast } from 'utils/toast';
import { getMemberId } from 'utils/utils';
// import styles from 'components/@pages/dashboard/styles/popups/BlogsPopup.module.scss';
import styles from './SkillsAdd.module.scss';

interface AddReviewProps {
  onClose: () => void;
  data?: string[];
  changeSkills: Dispatch<SetStateAction<string[] | undefined>>;
}

const AddReview: React.FC<AddReviewProps> = ({ onClose, data, changeSkills }) => {
  const [addReview] = useAddReviewsMutation();
  const [addUserReview] = useAddUserReviewsMutation();
  const [updateSkills] = useUpdateSkillsMutation();
  const { daoid } = useParams();
  const activeDAO = useTypedSelector(selectActiveDao);
  const [stars, setStars] = useState(0);
  const [link, setLink, _, clearlink] = useInput<HTMLTextAreaElement>('');

  const [skills, setSkills] = useState<string[]>(data || []);

  const computedForm = useMemo(() => {
    let starsValue = stars;
    let linkValue = link.trim();
    let isValid = starsValue > 0 && starsValue < 6 && linkValue !== '';

    return {
      isValid,
      starsValue,
      linkValue,
    };
  }, [stars, link]);

  const onRemoveSkills = (name: string) => {
    const filteredValues = skills.filter((skillName) => skillName !== name);
    setSkills(filteredValues);
  };

  const handleSkills = async () => {
    try {
      changeSkills(skills);
      onClose();
      const res = await updateSkills({
        memberId: getMemberId(),
        skills: skills,
      }).unwrap();
    } catch (err) {
      toast('Failure', 5000, 'Add skills failed', '')();
    }
  };

  const validate = (text: string) => {
    let reg = /^[A-Za-z- ]+$/; // valid alphabet with space
    return reg.test(text);
  };

  return (
    <Popup className={styles.root}>
      <PopupTitle
        icon="/img/icons/setup.png"
        title={
          <>
            <strong>Add</strong> Skills
          </>
        }
      />

      {/* <TextArea
        placeholder="Write your review"
        value={link}
        onChange={setLink}
        className={styles.textArea}
      /> */}
      <PopupSubtitle text="Rate the Project" className={styles.rateSubtitle} />
      <SetupSkillsSelected skills={skills} onRemoveSkill={onRemoveSkills} />
      <PopupSubtitle text="Your Rewiew" className={styles.reviewSubtitle} />
      <TextArea
        placeholder="Type text..."
        className={styles.textarea}
        value={link}
        onChange={setLink}
        onKeyDown={(event) => {
          if (event.key === 'Enter') {
            event.preventDefault();
            if (link.trim() === '') return;
            if (validate(link.trim())) {
              setSkills([...skills, link]);
            } else {
              toast(
                'Failure',
                5000,
                'Skill name cannot contain special characters',
                ''
              )();
            }
            clearlink();
          }
        }}
      />
      <Button
        color="green"
        className={styles.postBtn}
        disabled={!computedForm.isValid}
        onClick={handleSkills}
      >
        <span>Done</span>
      </Button>
    </Popup>
  );
};

export default AddReview;
