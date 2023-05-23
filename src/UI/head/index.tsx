import React from 'react';
import clsx from 'clsx';
import Breadcrumbs, { BreadcrumbsItem } from 'components/breadcrumbs';
import css from './head.module.scss';

interface HeadProps {
    className?: string;
    classNameRoot?: string;
    breadcrumbs?: BreadcrumbsItem[];
    children: React.ReactNode;
    dataParentId?: string;
}

const Title: React.FC<{ title: string }> = ({ title }) => (
    <h2 className={css.head_title}>{title}</h2>
);

const Head: React.FC<HeadProps> = ({ className, classNameRoot, breadcrumbs, children, dataParentId }) => {
    return (
        <header className={clsx(css.head, classNameRoot)} data-analytics-parent={dataParentId}>
            <div className="container">
                {breadcrumbs && (
                    <div className={css.head_breadcrumbs}>
                        <Breadcrumbs links={breadcrumbs} />
                    </div>
                )}
                <div className={clsx(css.head_content, className)}>{children}</div>
            </div>
        </header>
    );
};

export default Object.assign(Head, { Title });
