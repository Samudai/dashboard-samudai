import { selectPopups } from 'store/features/popup/popupSlice';
import { useTypedSelector } from 'hooks/useStore';
import { PopupBox } from '../components';
import DeleteViewPopup from './DeleteViewPopup';
import './DeleteView.scss';

const Deleteview: React.FC = () => {
  const { deleteView } = useTypedSelector(selectPopups);

  return (
    <PopupBox className="delete-view__popup" active={deleteView.active}>
      <DeleteViewPopup />
    </PopupBox>
  );
};

export default Deleteview;
