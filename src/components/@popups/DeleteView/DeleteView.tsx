import { selectPopups } from 'store/features/popup/slice';
import { useTypedSelector } from 'hooks/useStore';
import DeleteViewPopup from './DeleteViewPopup';
import './DeleteView.scss';
import PopupBox from '../components/PopupBox/PopupBox';

const Deleteview: React.FC = () => {
  const { deleteView } = useTypedSelector(selectPopups);

  return (
    <PopupBox className="delete-view__popup" active={deleteView.active}>
      <DeleteViewPopup />
    </PopupBox>
  );
};

export default Deleteview;
