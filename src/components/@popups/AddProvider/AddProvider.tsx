import React from 'react';
import PopupBox from '../components/PopupBox/PopupBox';
import { IPaymentsProvider } from 'root/@types/Payments';
import { selectPopups, toggleAddProvider } from 'store/features/popup/slice';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import AddProviderPopup from './AddProviderPopup';
import './AddProvider.scss';

export interface AddProviderProps {
  onSubmit?: (provider: IPaymentsProvider) => void;
}

const AddProvider: React.FC<AddProviderProps> = ({ onSubmit }) => {
  const { addProvider } = useTypedSelector(selectPopups);

  const dispatch = useTypedDispatch();
  const handleClose = () => {
    dispatch(toggleAddProvider(false));
  };

  return (
    <PopupBox onClose={handleClose} active={addProvider} className="add-payments__popup">
      <AddProviderPopup onSubmit={onSubmit} />
    </PopupBox>
  );
};

export default AddProvider;
