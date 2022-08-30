import React from 'react';
import { NfItem, NfTitle } from 'components/notifications/elements';
import {
  NfApplicants,
  NfRequest,
  NfTask,
  NfViewProfile,
  NfWidgetUpdate,
} from 'components/notifications/items';

// import styles from '../styles/Reviews.module.scss';

interface ReviewsProps {}

const Reviews: React.FC<ReviewsProps> = (props) => (
  <React.Fragment>
    <NfItem type="actions">
      <NfTitle>
        3 new Applicants for the vacancy "
        <span className="--clr-green">Product Designer</span>"
      </NfTitle>
      {Array.from({ length: 3 }).map((_, id) => (
        <NfApplicants key={id} />
      ))}
    </NfItem>
    <NfItem type="actions">
      <NfRequest type="connection" />
    </NfItem>
    <NfItem type="actions">
      <NfRequest type="cooperation" />
    </NfItem>
    <NfItem type="information">
      <NfTask />
    </NfItem>
    <NfItem type="information">
      <NfViewProfile />
    </NfItem>
    <NfItem type="alert">
      <NfWidgetUpdate />
    </NfItem>
  </React.Fragment>
);

export default Reviews;
