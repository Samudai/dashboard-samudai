import React from 'react';
import PopupBox from '../components/PopupBox/PopupBox';
import { IPaymentsWallet } from 'root/@types/Payments';
import { selectPopups, toggleAddProvider } from 'store/features/popup/slice';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import AddWalletPopup from './AddWalletPopup';
import './AddWallet.scss';

export interface AddWalletProps {
  onSubmit?: (wallet: IPaymentsWallet) => void;
}

const AddWallet: React.FC<AddWalletProps> = ({ onSubmit }) => {
  const { addWallet } = useTypedSelector(selectPopups);
  const dispatch = useTypedDispatch();
  const handleClose = () => {
    dispatch(toggleAddProvider(false));
  };

  return (
    <PopupBox onClose={handleClose} active={addWallet} className="add-payments__popup">
      <AddWalletPopup onSubmit={onSubmit} />
    </PopupBox>
  );
};

export default AddWallet;
