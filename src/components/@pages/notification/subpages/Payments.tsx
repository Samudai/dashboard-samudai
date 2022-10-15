import React from 'react';
import { NfItem, NfTitle } from 'components/notifications/elements';
import { NfBounty, NfPayment } from 'components/notifications/items';
import styles from '../styles/Payments.module.scss';

interface PaymentsProps {}

const Payments: React.FC<PaymentsProps> = (props) => {
  return (
    <React.Fragment>
      <NfItem type="information">
        <NfTitle>Payment Pending</NfTitle>
        <NfPayment />
      </NfItem>
      <NfItem type="actions">
        <NfTitle>
          Pending Payment for <span className="--clr-green">@alenawilliams01</span>
        </NfTitle>
        <NfPayment controls />
      </NfItem>
      <NfItem type="information">
        <NfTitle>Paid a bounty</NfTitle>
        <NfBounty />
      </NfItem>
    </React.Fragment>
  );
};

export default Payments;
