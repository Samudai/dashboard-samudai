import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useCreateDiscussionMutation } from 'store/services/Discussion/discussion';
import Popup from 'components/@popups/components/Popup/Popup';
import PopupTitle from 'components/@popups/components/PopupTitle/PopupTitle';
import Loader from 'components/Loader/Loader';
import Button from 'ui/@buttons/Button/Button';
import { cutText } from 'utils/format';
import { toast } from 'utils/toast';
import { getMemberId } from 'utils/utils';
import mixpanel from 'utils/mixpanel/mixpanelInit';
import './styles/ClaimSubdomain.scss';

interface IProps {
  onClose: () => void;
  data: any;
}
const CreateDiscussion: React.FC<IProps> = ({ onClose, data }) => {
  const [load, setLoad] = useState<boolean>(false);
  const [CreateDiscussion] = useCreateDiscussionMutation();
  const navigate = useNavigate();
  const { daoid } = useParams();

  const handleCreateDiscussion = async () => {
    try {
      const res = await CreateDiscussion({
        discussion: {
          dao_id: daoid!,
          topic: data?.title,
          description: cutText(data?.body, 200),
          created_by: getMemberId(),
          category: 'proposal',
          category_id: undefined,
          closed: false,
        },
        participants: [],
      }).unwrap();
      console.log(data)
       mixpanel.track('create_discussion', {
            discussion_id: res.data.discussion_id,
            dao_id: daoid,
            topic: data?.title,
            created_by: getMemberId(),
            category: 'proposal',
            id: data?.id,
            origin: 'dashboard',
            closedStatus: false,
            timestamp: new Date().toUTCString(),
          });
      res?.data && navigate(`/${daoid}/discussions/${res?.data?.discussion_id}`);
    } catch (err) {
      toast('Failure', 5000, 'Creating discussion failed', '')();
    }
  };

  return (
    <>
      {
        <Popup className="add-payments add-payments_complete">
          <PopupTitle
            className="add-payments__title"
            icon="/img/icons/complete.png"
            title={'Create a discussion'}
          />
          {/* <div className="add-payments__mark">
            <MarkIcon />
          </div> */}
          <div style={{ display: 'flex' }}></div>

          <span style={{ color: 'white', marginTop: '20px' }}>
            This proposal has no linked discussion, do you want to create a new one?
          </span>

          <div style={{ marginTop: '50px', minWidth: '30px' }}>
            <Button
              // className={clsx(styles.add - payments__complete - btn, styles.marginTop)}
              color="orange"
              style={{ width: '100px' }}
              onClick={handleCreateDiscussion}
            >
              <span>Create</span>
            </Button>
          </div>
        </Popup>
      }
      {load && <Loader />}
    </>
  );
};

export default CreateDiscussion;
