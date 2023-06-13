import React, { useState } from 'react';
import { SidebarControls } from './ui/sidebar-controls';
import { SidebarDaos } from './ui/sidebar-daos';
import clsx from 'clsx';
import { useClickOutside } from 'hooks/useClickOutside';
import ArrowLeftIcon from 'ui/SVG/ArrowLeftIcon';
import css from './sidebar.module.scss';

const Sidebar: React.FC = () => {
    const [isExpanded, setIsExpanded] = useState(false);
    const sidebarRef = useClickOutside<HTMLElement>(() => setIsExpanded(false));

    const toggleSidebar = () => setIsExpanded(!isExpanded);

    return (
        <aside
            className={clsx(css.sidebar, isExpanded && css.sidebarExpanded)}
            ref={sidebarRef}
            data-analytics-parent="sidebar"
        >
            <div className={css.sidebar_box}>
                <header className={css.sidebar_head} data-analytics-parent="sidebar_header">
                    <button
                        className={css.sidebar_logoBtn}
                        onClick={() => window.open('https://www.samudai.xyz', '_blank')}
                        data-analytics-click="samudai_button"
                    >
                        <img src={require('images/logo.png')} alt="logo" />
                    </button>
                    <button
                        className={css.sidebar_menuCloseBtn}
                        onClick={toggleSidebar}
                        data-analytics-click="toggle_sidebar"
                    >
                        <ArrowLeftIcon />
                    </button>
                </header>

                <button
                    className={css.sidebar_menuBtn}
                    onClick={toggleSidebar}
                    data-analytics-click="sidebar_menu"
                >
                    <span className={css.sidebar_menuBtn_inner}>
                        <span />
                    </span>
                </button>

                <SidebarDaos
                    className={css.sidebar_daos}
                    extended={isExpanded}
                    onShrinkMenu={() => setIsExpanded(false)}
                />

                <SidebarControls extended={isExpanded} onShrinkMenu={() => setIsExpanded(false)} />
            </div>
        </aside>
    );
};

export default Sidebar;
