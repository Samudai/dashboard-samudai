import { AccessEnums } from '@samudai_xyz/gateway-consumer-types';
import { selectAccess } from 'store/features/common/slice';
import usePopup from 'hooks/usePopup';
import { useTypedSelector } from 'hooks/useStore';
import CreateForm from 'components/@popups/CreateForm/CreateForm';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import Block from 'components/Block/Block';
import Button from 'ui/@buttons/Button/Button';
import MarkIcon from 'ui/SVG/MarkIcon';
import DealPipelineItem from './DealPipelineItem';
import styles from './styles/DealPipeline.module.scss';

interface DealPipelineProps {}

const DealPipeline: React.FC<DealPipelineProps> = (props) => {
  const createFormPopup = usePopup();
  const access = useTypedSelector(selectAccess) === AccessEnums.AccessType.MANAGE_DAO;

  return (
    <Block className={styles.root}>
      <Block.Header>
        <Block.Title>Deal Pipeline</Block.Title>
        {access && (
          <Button
            color="orange"
            className={styles.applyBtn}
            onClick={createFormPopup.open}
          >
            <div className={styles.markIcon}>
              <MarkIcon />
            </div>
            <span>Apply</span>
          </Button>
        )}
      </Block.Header>
      <Block.Scrollable>
        <ul className={styles.list}>
          {Array.from({ length: 3 }).map((_, id) => (
            <DealPipelineItem name="Deal name" date="2022-10-07T09:00:00.470Z" key={id} />
          ))}
        </ul>
      </Block.Scrollable>
      <PopupBox active={createFormPopup.active} onClose={createFormPopup.close}>
        <CreateForm />
      </PopupBox>
    </Block>
  );
};

export default DealPipeline;
