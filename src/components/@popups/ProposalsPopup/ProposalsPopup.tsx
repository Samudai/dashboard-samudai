import ProposalsItem from 'components/@widgets/Proposals/ProposalsItem';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import { selectPopups, toggleProposalsPopup } from 'store/features/popup/slice';
import PopupBox from '../components/PopupBox/PopupBox';
import ProposalsContent from './ProposalsContent';
import './ProposalsPopup.scss';

const ProposalsPopup: React.FC<{ data: any[] }> = ({
  data
}) => {
  const { proposals } = useTypedSelector(selectPopups);
  const dispatch = useTypedDispatch();

  const handleClose = () => {
    dispatch(toggleProposalsPopup(false));
  };

  return (
    <PopupBox
      active={proposals}
      onClose={handleClose}
      className='proposals-popup__popup'
    >
      <ProposalsContent>
        {data?.map((item) => (
          <ProposalsItem key={item.id} {...item} />
        ))}
      </ProposalsContent>
    </PopupBox>
  );
}

export default ProposalsPopup;