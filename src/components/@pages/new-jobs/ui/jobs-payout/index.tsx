import React from 'react';
import { PayoutTotal } from 'components/payout';
import Button from 'ui/@buttons/Button/Button';
import CloseButton from 'ui/@buttons/Close/Close';
import css from './jobs-payout.module.scss';

interface JobsPayoutProps {
    totalPayout: Record<string, number>;
    renderPayout: React.ReactNode;
    onClose: () => void;
    onConfirm: () => void;
    type: string;
}

export const JobsPayout: React.FC<JobsPayoutProps> = ({
    onClose,
    onConfirm,
    totalPayout,
    renderPayout,
    type,
}) => {
    return (
        <div className={css.payout} data-analytics-parent="jobs_payout_modal">
            <header className={css.head}>
                <h3 className={css.head_title}>Setup a Payout</h3>
                <CloseButton onClick={onClose} />
            </header>
            <div className={css.content}>
                {/* <h3 className={css.content_title}>Task</h3> */}
                <div className={css.content_container}>{renderPayout}</div>
            </div>
            <footer className={css.foot}>
                <PayoutTotal title="Payout Summary" data={totalPayout} />
                <div className={css.controls}>
                    <Button
                        className={css.controls_confirmBtn}
                        onClick={onConfirm}
                        color="green"
                        data-analytics-click="confirm_payout_button"
                    >
                        <span>{type === 'task' ? 'Post Job' : 'Post Bounty' }</span>
                    </Button>
                </div>
            </footer>
        </div>
    );
};
