import { useEffect, useState } from 'react';
import { removeView } from 'store/features/dao/slice';
import { IView } from 'types/DAO';
import {
  selectPopups,
  toggleDeleteView,
} from 'store/features/popup/slice';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import Button from 'ui/Button/Button';
import Popup from '../components/Popup/Popup';
import PopupTitle from '../components/PopupTitle/PopupTitle';

const DeleteViewPopup: React.FC = () => {
  const [view, setView] = useState<IView | null>(null);
  const { deleteView } = useTypedSelector(selectPopups);
  const dispatch = useTypedDispatch();

  const onCancel = () => {
    dispatch(
      toggleDeleteView({
        active: false,
        view: null,
      })
    );
  };

  const onConfirm = () => {
    if (view) {
      dispatch(removeView(view.id));
      onCancel(); // To close popup
    }
  };

  useEffect(() => {
    // Required for spawn animation.
    // Otherwise the content will disappear.
    if (deleteView.active) {
      setView(deleteView.view);
    }
  }, [deleteView]);

  return (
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
        <Button
          className="delete-view__btn delete-view__btn_cancel"
          onClick={onCancel}
        >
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
  );
};

export default DeleteViewPopup;
