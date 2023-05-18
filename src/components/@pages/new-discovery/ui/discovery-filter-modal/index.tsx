import React from 'react';
import Switch from 'ui/Switch/Switch';
import { DiscoveryFilterInputs } from '../../types';
import { DiscoveryFilterItem } from '../discovery-filter-item';
import css from './discovery-filter-modal.module.scss';
import { 
    useGetDaoTagsQuery, 
    useGetContributorTagsQuery, 
    useGetContributorSkillsQuery 
} from 'store/services/Discovery/Discovery';
import { SetFieldsType } from 'hooks/use-object-state';
import { useDiscoveryFilter } from '../../lib/hooks';

interface DiscoveryFilterModalProps {
    type: string;
    filter: DiscoveryFilterInputs;
    onClose: () => void
    setFilter: SetFieldsType<DiscoveryFilterInputs>;
}

export const DiscoveryFilterModal: React.FC<DiscoveryFilterModalProps> = ({
    type,
    filter,
    setFilter,
    onClose
}) => {
    const {data: daoTagList} = useGetDaoTagsQuery();
    const {data: contributorTagList} = useGetContributorTagsQuery();
    const {data: contributorSkillList} = useGetContributorSkillsQuery();
    const { defaultFilter } = useDiscoveryFilter();

    const onClear = () => {
        setFilter(defaultFilter);
    }

    const onCollaborate = () => {
        setFilter({ 
            open_to_collaborate: !filter.open_to_collaborate 
        });
    }

    const onOpportunity = () => {
        setFilter({ 
            open_for_opportunity: !filter.open_for_opportunity 
        });
    }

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

            {type === 'dao' && (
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
                        active={filter.open_to_collaborate} 
                    />
                </div>
            )}

            {type === 'contributor' && (
                <div 
                    className={css.collaborate}
                    onClick={onOpportunity}
                >
                    <p className={css.collaborate_text}>
                        <span>Open for</span>{' '}
                        <span>Opportunity</span>
                    </p>
                    
                    <Switch 
                        className={css.collaborate_radio}
                        active={filter.open_for_opportunity} 
                    />
                </div>
            )}

            <DiscoveryFilterItem 
                title="Tags"
                items={(type === 'dao' ? daoTagList?.data?.tags : contributorTagList?.data?.tags) || []}
                maxShowItems={7}
                selectedItems={filter.tags}
                renderItem={item => <>{item}</>}
                onChange={(tags) => setFilter({ tags })}
            />

            {type === 'contributor' && (
                <DiscoveryFilterItem 
                    title="Skills"
                    items={contributorSkillList?.data?.skills || []}
                    maxShowItems={7}
                    selectedItems={filter.skills}
                    renderItem={item => <>{item}</>}
                    onChange={(skills) => setFilter({ skills })}
                />
            )}
        </div>
    );
}