import React, { useState } from 'react';
import clsx from 'clsx';
import { useClickOutside } from 'hooks/useClickOutside';
import ArrowLeftIcon from 'ui/SVG/ArrowLeftIcon';
import css from './sidebar.module.scss';
import { SidebarDaos } from './ui/sidebar-daos';
import { SidebarControls } from './ui/sidebar-controls';

const Sidebar: React.FC = () => {
    const [isExpanded, setIsExpanded] = useState(false);
    const sidebarRef = useClickOutside<HTMLElement>(() => setIsExpanded(false));

    const toggleSidebar = () => setIsExpanded(!isExpanded);

    return (
        <aside className={clsx(css.sidebar, isExpanded && css.sidebarExpanded)} ref={sidebarRef}>
            <div className={css.sidebar_box}>
                <header className={css.sidebar_head}>
                    <button
                        className={css.sidebar_logoBtn}
                        onClick={() => window.open('https://www.samudai.xyz', '_blank')}
                    >
                        <img src={require('images/logo.png')} alt="logo" />
                    </button>
                    <button 
                        className={css.sidebar_menuCloseBtn} 
                        onClick={toggleSidebar}
                    >
                        <ArrowLeftIcon />
                    </button>
                </header>

                <button className={css.sidebar_menuBtn} onClick={toggleSidebar}>
                    <span className={css.sidebar_menuBtn_inner}>
                        <span />
                    </span>
                </button>

                <SidebarDaos 
                    className={css.sidebar_daos} 
                    extended={isExpanded} 
                    onShrinkMenu={() => setIsExpanded(false)}
                />

                <SidebarControls 
                    extended={isExpanded} 
                    onShrinkMenu={() => setIsExpanded(false)}
                />
            </div>
        </aside>
    );
};

export default Sidebar;
