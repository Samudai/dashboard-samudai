import React from 'react';
import PopupBox from '../components/PopupBox/PopupBox';
import { IPaymentsWallet } from 'root/@types/Payments';
import { selectPopups } from 'store/features/popup/slice';
import { useTypedSelector } from 'hooks/useStore';
import AddWalletPopup from './AddWalletPopup';
import './AddWallet.scss';

export interface AddWalletProps {
  onSubmit?: (wallet: IPaymentsWallet) => void;
}

const AddWallet: React.FC<AddWalletProps> = ({ onSubmit }) => {
  const { addWallet } = useTypedSelector(selectPopups);

  return (
    <PopupBox active={addWallet} className="add-payments__popup">
      <AddWalletPopup onSubmit={onSubmit} />
    </PopupBox>
  );
};

export default AddWallet;
