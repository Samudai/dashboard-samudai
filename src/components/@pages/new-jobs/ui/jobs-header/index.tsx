import React, { useEffect, useMemo, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import Button from 'ui/@buttons/Button/Button';
import Input from 'ui/@form/Input/Input';
import Head from 'ui/head';
import Magnifier from 'ui/SVG/Magnifier';
import PlusIcon from 'ui/SVG/PlusIcon';
import SettingsIcon from 'ui/SVG/SettingsIcon';
import { ArchiveIcon } from '../icons/archive-icon';
import css from './jobs-header.module.scss';
import { AccessEnums } from '@samudai_xyz/gateway-consumer-types';
import { useTypedSelector } from 'hooks/useStore';
import { selectAccessList } from 'store/features/common/slice';
import { BreadcrumbsItem } from 'components/breadcrumbs';

interface JobsHeaderProps {
    currentLink: string | string[];
    title: string;
    jobType?: string;
    controls?: {
        filter?: boolean;
        archive?: boolean;
        addNew?: boolean;
        filterRow?: boolean;
    }
    search?: string;
    setSearch?: (search: string) => void;
    onCreator?: () => void;
    breadcrumbs: BreadcrumbsItem[];
}

export const JobsHeader: React.FC<JobsHeaderProps> = ({ 
    currentLink, 
    title,
    jobType,
    search,
    setSearch,
    onCreator,
    breadcrumbs,
    controls = {
        addNew: true,
        archive: true,
        filter: true,
        filterRow: true
    }
}) => {

    const location = useLocation();
    const links = Array.isArray(currentLink) ? currentLink : [currentLink];
    const daoAccessList = useTypedSelector(selectAccessList);

    const createAccess = useMemo(() => {
        const manageAccessList = Object.values(daoAccessList)
            .filter(access => access === AccessEnums.AccessType.MANAGE_DAO)
        return Boolean(manageAccessList.length)
    }, [daoAccessList]);

    return (
        <Head
            breadcrumbs={[{ name: 'Jobs' }, ...breadcrumbs]}
        >
            <div className={css.header_row}>
                <Head.Title 
                    title={title} 
                />
                <Input
                    value={search}
                    onChange={e => setSearch?.(e.target.value)}
                    className={css.header_input}
                    icon={<Magnifier className={css.header_input_magnifier} />}
                    placeholder="Search Job"
                />
                {controls.filter && (
                    <Button className={css.filter_btn} color='transparent'>
                        <SettingsIcon />
                        <span>Filter</span>
                    </Button>
                )}
                {controls.archive && (
                    <NavLink 
                        className={css.archive_btn} 
                        to={`${location.pathname}/archive`}
                    >
                        <ArchiveIcon />
                        <span>Archive</span>
                    </NavLink>
                )}
                {controls.addNew && createAccess && (
                    <Button 
                        className={css.add_btn} 
                        onClick={onCreator}
                        color="orange"
                    >
                        <PlusIcon />
                        <span>Add New</span>
                    </Button>
                )}
            </div>
            {/* <div className={css.header_row}></div> */}
        </Head>
    );
}