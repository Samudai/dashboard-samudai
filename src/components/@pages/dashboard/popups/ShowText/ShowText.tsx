import React from 'react';
import { useParams } from 'react-router-dom';
import { ActivityEnums } from '@samudai_xyz/gateway-consumer-types/';
import { selectActiveDao, selectActiveDaoName } from 'store/features/common/slice';
import { useSnapshotAuthMutation } from 'store/services/Login/login';
import useInput from 'hooks/useInput';
import { useTypedSelector } from 'hooks/useStore';
import PopupTitle from 'components/@popups/components/PopupTitle/PopupTitle';
import Button from 'ui/@buttons/Button/Button';
import Input from 'ui/@form/Input/Input';
import TextArea from 'ui/@form/TextArea/TextArea';
import PenIcon from 'ui/SVG/PenIcon';
import { Snapchat } from 'ui/SVG/socials';
import { RequestType } from 'utils/activity/sendActivityUpdate';
import { updateActivity } from 'utils/activity/updateActivity';
import { getInitial } from 'utils/utils';
import styles from './ShowText.module.scss';

interface ShowTextProps {
    onCloseModal?: () => void;
    title?: string;
    text: string;
}

const ShowText: React.FC<ShowTextProps> = ({ onCloseModal, text, title }) => {
    const [snapshotAuth] = useSnapshotAuthMutation();
    const { daoid } = useParams();
    const [spaceId, setSpaceId] = useInput('');
    const daoName = useTypedSelector(selectActiveDaoName);
    const initial = getInitial(daoName);

    return (
        <React.Fragment>
            <PopupTitle icon={'/img/icons/about.png'} title={title || ''} />
            <TextArea
                title=""
                disabled
                value={text}
                // onChange={setSpaceId}
                className={styles.input}
                style={{ color: '#a0a0a0e0' }}
            />
            {/* <Button color="green" className={styles.doneBtn}>
        <span>Done</span>
      </Button> */}
        </React.Fragment>
    );
};

export default ShowText;
