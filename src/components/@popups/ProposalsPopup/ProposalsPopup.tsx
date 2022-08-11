import ProposalsItem from 'components/@widgets/Proposals/ProposalsItem';
import { useTypedSelector } from 'hooks/useStore';
import { selectPopups } from 'store/features/popup/slice';
import PopupBox from '../components/PopupBox/PopupBox';
import ProposalsContent from './ProposalsContent';
import './ProposalsPopup.scss';

const ProposalsPopup: React.FC<{ data: any[] }> = ({
  data
}) => {
  const { proposals } = useTypedSelector(selectPopups);

  return (
    <PopupBox
      active={proposals}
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