import Sprite from 'components/sprite';
import { useClickOutside } from 'hooks/useClickOutside';
import React, { useEffect, useState } from 'react';
import Checkbox from 'ui/@form/Checkbox/Checkbox';
import Input from 'ui/@form/Input/Input';
import css from './projects-search.module.scss';

interface ProjectBaseState {
    project_id: string; 
    title: string; 
}

interface ProjectsSearchProps {
    projects: ProjectBaseState[]
}

export const ProjectsSearch: React.FC<ProjectsSearchProps> = ({
    projects
}) => {
    const [searchValue, setSearchValue] = useState('');
    const [foundProjects, setFoundProjects] = useState<ProjectBaseState[]>([]);

    const ref = useClickOutside<HTMLDivElement>(() => {
        setFoundProjects([]);
        setSearchValue('');
    });

    useEffect(() => {
        let val = searchValue.trim().toLowerCase();
        if(val.length > 2) {
            setFoundProjects(projects.filter(p => p.title.toLowerCase().includes(val)));
        } else {
            setFoundProjects([]);
        }
    }, [searchValue])
    
    return (
        <div 
            ref={ref}
            className={css.search}
        >
            <Input 
                value={searchValue}
                onChange={ev => setSearchValue(ev.target.value)}
                className={css.search_input}
                icon={
                    <Sprite 
                        className={css.search_icon}
                        url="/img/sprite.svg#magnifier"
                    />
                }
                placeholder="Search DAO"
            />
            {foundProjects.length > 0 && (
                <ul className={css.dropdown}>
                    {foundProjects.map(project => (
                        <li 
                            className={css.dropdown_item} 
                            key={project.project_id}
                        >
                            <Checkbox className={css.dropdown_checkbox} active={false} />
                            <span className={css.dropdown_name}>{project.title}</span>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}