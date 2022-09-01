import React from 'react';
import { NfItem, NfTitle } from 'components/notifications/elements';
import {
  NfApplicants,
  NfEvent,
  NfJob,
  NfProject,
  NfProposal,
  NfRequest,
  NfTask,
  NfViewProfile,
  NfWidgetUpdate,
} from 'components/notifications/items';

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
      <NfTitle className="nf-img">
        <img src="/mockup/img/user-3.png" alt="user" />
        <p className="nf-title-text">Phyllis Hall updated task status </p>
      </NfTitle>
      <NfTask />
    </NfItem>
    <NfItem type="information">
      <NfViewProfile />
    </NfItem>
    <NfItem type="alert">
      <NfWidgetUpdate />
    </NfItem>
    <NfItem type="alert">
      <NfTitle className="nf-img">
        <img src="/mockup/img/user-1.png" alt="user" />
        <p className="nf-title-text">Alena Williams add new Upcoming event</p>
      </NfTitle>
      <NfEvent />
    </NfItem>
    <NfItem type="alert">
      <NfTitle>Proposal posted</NfTitle>
      <NfProposal />
    </NfItem>
    <NfItem type="information">
      <NfTitle className="nf-img">
        <img src="/mockup/img/user-3.png" alt="user" />
        <p className="nf-title-text">
          Phyllis Hall invited you to the project,accept the invite{' '}
        </p>
      </NfTitle>
      <NfProject />
    </NfItem>
    <NfItem type="information">
      <NfTitle className="nf-img">
        <img src="/mockup/img/clan-logo-1.png" alt="user" />
        <p className="nf-title-text">
          For your job application <span className="--clr-orange">xyz DAO</span> wants to
          speak with you
        </p>
      </NfTitle>
      <NfJob />
    </NfItem>
  </React.Fragment>
);

export default Reviews;
