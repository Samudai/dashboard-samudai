import { PayoutTotal } from 'components/payout';
import React from 'react';
import Button from 'ui/@buttons/Button/Button';
import CloseButton from 'ui/@buttons/Close/Close';
import css from './jobs-payout.module.scss';

interface JobsPayoutProps {
    totalPayout: Record<string, number>;
    renderPayout: React.ReactNode;
    onClose: () => void;
    onConfirm: () => void;
}

export const JobsPayout: React.FC<JobsPayoutProps> = ({ 
    onClose, 
    onConfirm,
    totalPayout,
    renderPayout
}) => {
    return (
        <div className={css.payout}>
            <header className={css.head}>
                <h3 className={css.head_title}>Setup a Payout</h3>
                <CloseButton onClick={onClose} />
            </header>
            <div className={css.content}>
                <h3 className={css.content_title}>Task</h3>
                <div className={css.content_container}>
                    {renderPayout}
                </div>
            </div>
            <footer className={css.foot}>
                <PayoutTotal 
                    data={totalPayout}
                />
                <div className={css.controls}>
                    <Button 
                        className={css.controls_confirmBtn} 
                        onClick={onConfirm}
                        color="green"
                    >
                        <span>Confirm Payout</span>
                    </Button>
                </div>
            </footer>
        </div>
    );
}