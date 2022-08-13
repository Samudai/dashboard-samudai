import React from 'react';
import PopupBox from '../components/PopupBox/PopupBox';
import { IPaymentsProvider } from 'root/@types/Payments';
import { selectPopups } from 'store/features/popup/slice';
import { useTypedSelector } from 'hooks/useStore';
import AddProviderPopup from './AddProviderPopup';
import './AddProvider.scss';

export interface AddProviderProps {
  onSubmit?: (provider: IPaymentsProvider) => void;
}

const AddProvider: React.FC<AddProviderProps> = ({ onSubmit }) => {
  const { addProvider } = useTypedSelector(selectPopups);

  return (
    <PopupBox active={addProvider} className="add-payments__popup">
      <AddProviderPopup onSubmit={onSubmit} />
    </PopupBox>
  );
};

export default AddProvider;
