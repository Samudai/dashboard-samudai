import React from 'react';
import clsx from 'clsx';
import { useDAO } from 'components/new-sidebar/lib/hooks';
import PlusIcon from 'ui/SVG/PlusIcon';
import { getInitial } from 'utils/utils';
import css from './sidebar-daos.module.scss';

interface SidebarDaosProps {
    extended: boolean;
    className?: string;
    onShrinkMenu?: () => void;
}

export const SidebarDaos: React.FC<SidebarDaosProps> = ({ extended, className, onShrinkMenu }) => {
    const { DAOList, activeDAO, handleAddDao, handleChangeDao } = useDAO(onShrinkMenu);

    const checkDaoActive = (daoId: string) => activeDAO.id === daoId;

    return (
        <div className={clsx(css.daos, extended && css.daosExtended, className)}>
            <div className={css.daos_list}>
                {DAOList.map((dao) => (
                    <button
                        className={clsx(
                            css.daos_item,
                            checkDaoActive(dao.id) && css.daos_itemActive
                        )}
                        onClick={!checkDaoActive(dao.id) ? () => handleChangeDao(dao) : undefined}
                        key={dao.id}
                    >
                        <span className={css.daos_logo}>
                            <span>{getInitial(dao.name)}</span>
                        </span>
                        <span className={css.daos_name}>
                            <span>{dao.name}</span>
                        </span>
                    </button>
                ))}
                <button className={css.daos_item} onClick={handleAddDao}>
                    <span className={css.daos_addBtn}>
                        <PlusIcon />
                    </span>
                </button>
            </div>
        </div>
    );
};
