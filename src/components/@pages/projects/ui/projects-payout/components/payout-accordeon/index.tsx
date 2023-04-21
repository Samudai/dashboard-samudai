import clsx from 'clsx';
import React, { useEffect, useRef, useState } from 'react';
import css from './payout-accordeon.module.scss';

interface PayoutAccordeonProps {
    className?: string;
    classNameActive?: string;
    button: React.ReactNode;
    content: React.ReactNode;
}

export const PayoutAccordeon: React.FC<PayoutAccordeonProps> = ({ 
    className,
    classNameActive,
    button, 
    content 
}) => {
    const [active, setActive] = useState(false);
    const contentRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if(!contentRef.current) return;
        const element = contentRef.current
        element.style.height = active ? "auto" : "0px";
        element.style.overflow = active ? "visible" : "hidden";
    });

    return (
        <div className={clsx(
            className,
            css.accordeon,
            active && classNameActive 
        )}>
            <div className={css.accordeon_btn} onClick={setActive.bind(null, !active)}>
                {button}
            </div>
            <div 
                ref={contentRef}
                className={css.accordeon_content}
            >
                {content}
            </div>
        </div>
    );
}