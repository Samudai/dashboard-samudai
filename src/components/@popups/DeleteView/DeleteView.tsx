import Popup from '../components/Popup/Popup';
import PopupBox from '../components/PopupBox/PopupBox';
import PopupTitle from '../components/PopupTitle/PopupTitle';
import { IView } from 'utils/types/DAO';
import { removeView } from 'store/features/dao/slice';
import { useTypedDispatch } from 'hooks/useStore';
import Button from 'ui/@buttons/Button/Button';
import { PopupShowProps } from '../types';
import './DeleteView.scss';

interface DeleteViewProps extends PopupShowProps {
  view: IView | null;
}

const DeleteView: React.FC<DeleteViewProps> = ({ active, onClose, view }) => {
  const dispatch = useTypedDispatch();

  const onConfirm = () => {
    if (view) {
      dispatch(removeView(view.id));
      onClose(); // To close popup
    }
  };

  return (
    <PopupBox className="delete-view__popup" active={active}>
      <Popup className="delete-view">
        <PopupTitle
          icon="/img/icons/delete.png"
          title={
            <>
              Delete <strong>{view && view.name}</strong>?
            </>
          }
        />
        <div className="delete-view__nav">
          <Button className="delete-view__btn delete-view__btn_cancel" onClick={onClose}>
            <span>Cancel</span>
          </Button>
          <Button
            className="delete-view__btn delete-view__btn_delete"
            onClick={onConfirm}
          >
            <span>Delete</span>
          </Button>
        </div>
      </Popup>
    </PopupBox>
  );
};

export default DeleteView;
