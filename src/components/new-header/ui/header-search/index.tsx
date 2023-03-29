import useInput from 'hooks/useInput';
import React from 'react';
import Input from 'ui/@form/Input/Input';
import Magnifier from 'ui/SVG/Magnifier';
import css from './header-search.module.scss';

interface HeaderSearchProps {
    className?: string;
}

export const HeaderSearch: React.FC<HeaderSearchProps> = ({ className }) => {
    const [searchValue, setSearchValue] = useInput('');

    return (
        <div className={className}>
            <Input 
                value={searchValue}
                onChange={setSearchValue}
                className={css.search}
                icon={<Magnifier className={css.search_icon} />}
                placeholder="Keyword"
            />
        </div>
    );
}