import React, { useEffect, useState } from 'react';
import Switch from 'ui/Switch/Switch';
import { DiscoveryFilterInputs } from '../../types';
import { DiscoveryFilterItem } from '../discovery-filter-item';
import css from './discovery-filter-modal.module.scss';

interface DiscoveryFilterModalProps {
    dao_types: string[];
    tags: string[];
    members: DiscoveryFilterInputs['members'];
    filter: DiscoveryFilterInputs;
    onClose: () => void
    onFilterChange: (filter: DiscoveryFilterInputs) => void;
}

export const DiscoveryFilterModal: React.FC<DiscoveryFilterModalProps> = ({
    dao_types,
    members,
    filter,
    tags,
    onFilterChange,
    onClose
}) => {
    const [localFilter, setLocalFilter] = useState(filter);

    const onClear = () => {
        onFilterChange({
            ...filter,
            dao_types: [],
            members: [],
            tags: [],
            open_to_collaborate: true,
            search: '',
        });
        onClose();
    }

    const onCollaborate = () => {
        setLocalFilter({ 
            ...localFilter, open_to_collaborate: 
            !localFilter.open_to_collaborate 
        });
    }

    useEffect(() => {
        return () => onFilterChange(localFilter);
    }, []);

    return (
        <div className={css.filter}>
            <div className={css.head}>
                <h4 className={css.head_title}>Filter</h4>
                <button 
                    className={css.head_clearBtn} 
                    onClick={onClear}
                >
                    Clear all
                </button>
            </div>

            <div 
                className={css.collaborate}
                onClick={onCollaborate}
            >
                <p className={css.collaborate_text}>
                    <span>Open to</span>{' '}
                    <span>Collaborate</span>
                </p>
                
                <Switch 
                    className={css.collaborate_radio}
                    active={localFilter.open_to_collaborate} 
                />
            </div>

            <DiscoveryFilterItem 
                title="DAO Types"
                items={dao_types}
                maxShowItems={5}
                selectedItems={localFilter.dao_types}
                renderItem={item => <>{item}</>}
                onChange={(dao_types) => setLocalFilter({ ...localFilter, dao_types })}
            />

            <DiscoveryFilterItem 
                title="Tags"
                items={tags}
                maxShowItems={7}
                selectedItems={localFilter.tags}
                renderItem={item => <>{item}</>}
                onChange={(tags) => setLocalFilter({ ...localFilter, tags })}
            />

            <DiscoveryFilterItem 
                title="Tags"
                items={members}
                maxShowItems={7}
                selectedItems={localFilter.members}
                renderItem={item => <>{item.label}</>}
                onChange={(members) => setLocalFilter({ ...localFilter, members })}
            />
        </div>
    );
}