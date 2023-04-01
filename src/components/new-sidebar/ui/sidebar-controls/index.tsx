import React, { useEffect, useRef, useState } from 'react';
import { NavLink } from 'react-router-dom';
import clsx from 'clsx';
import { useClickOutside } from 'hooks/useClickOutside';
import ArrowLeftIcon from 'ui/SVG/ArrowLeftIcon';
import HelpCenterIcon from 'ui/SVG/HelpCenterIcon';
import Settings from 'ui/SVG/Settings';
import { getMemberId } from 'utils/utils';
import css from './sidebar-controls.module.scss';

interface SidebarControlsProps {
    extended: boolean;
    onShrinkMenu: () => void;
}

const ControlsBox = () => (
    <div className={css.controls_help_box}>
        <NavLink className={css.controls_help_item} to="/">
            FAQs
        </NavLink>
        <NavLink className={css.controls_help_item} to="/">
            Report a Bug
        </NavLink>
        <NavLink className={css.controls_help_item} to="/">
            Talk to Us
        </NavLink>
    </div>
);

export const SidebarControls: React.FC<SidebarControlsProps> = ({ extended, onShrinkMenu }) => {
    const [helpActive, setHelpActive] = useState(false);
    const buttonRef = useClickOutside<HTMLDivElement>(() => setHelpActive(false));
    const helpMenuRef = useRef<HTMLDivElement>(null);

    const toggleActive = () => setHelpActive(!helpActive);

    useEffect(() => {
        if (!extended) {
            setHelpActive(false);
        }
    }, [extended]);

    useEffect(() => {
        if (!helpMenuRef.current) return;
        const helpEl = helpMenuRef.current;
        helpEl.style.height = `${helpActive && extended ? helpEl.scrollHeight : 0}px`;
    }, [helpActive]);

    return (
        <div
            className={clsx(
                css.controls,
                extended && css.controlsExtended,
                helpActive && css.controlsHelpActive
            )}
        >
            <div className={css.controls_box}>
                <div className={css.controls_wrap_btn} ref={buttonRef}>
                    <button
                        className={`${css.controls_btn} ${css.controls_btnHelp}`}
                        onClick={toggleActive}
                    >
                        <HelpCenterIcon />
                        <span>Help Center</span>
                        <strong>
                            <ArrowLeftIcon />
                        </strong>
                    </button>
                    <div className={css.controls_help} ref={helpMenuRef}>
                        <ControlsBox />
                    </div>
                    {!extended && (
                        <div className={css.controls_help_standard}>
                            <ControlsBox />
                        </div>
                    )}
                </div>
                <NavLink
                    to={'/' + getMemberId() + '/settings/contributor'}
                    className={css.controls_btn}
                    onClick={onShrinkMenu}
                >
                    <Settings />
                    <span>Settings</span>
                </NavLink>
            </div>
        </div>
    );
};
