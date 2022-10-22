import React, { useState } from 'react';
import ReactPaginate from 'react-paginate';
import { NavLink } from 'react-router-dom';
import { ProjectResponse } from '@samudai_xyz/gateway-consumer-types';
import clsx from 'clsx';
import { getProjectByMemberIdQRequest } from 'store/services/projects/model';
import usePopup from 'hooks/usePopup';
import ProjectCreate from 'components/@popups/ProjectCreate/ProjectCreate';
import ProjectImport from 'components/@popups/ProjectImport/ProjectImport';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import { ProjectCard } from 'components/project';
import Button from 'ui/@buttons/Button/Button';
import NavButton from 'ui/@buttons/NavButton/NavButton';
import LayoutGridIcon from 'ui/SVG/LayoutGridIcon';
import LayoutRowIcon from 'ui/SVG/LayoutRowIcon';
import PlusIcon from 'ui/SVG/PlusIcon';
import { IProject } from 'utils/types/Project';
import styles from '../styles/Projects.module.scss';

enum LayoutType {
  BLOCKS,
  ROWS,
}

interface ProjectsProps {
  projects: ProjectResponse[];
  fetch1: (arg0: getProjectByMemberIdQRequest) => void;
}

const Projects: React.FC<ProjectsProps> = ({ projects, fetch1 }) => {
  const projectImport = usePopup();
  const projectCreate = usePopup();
  const [page, setPage] = useState(0);
  const MAX_ELEMENTS_PER_PAGE = 3;
  const COUNT_SHOW_PAGES =
    projects.filter((val) => val.access !== 'hidden').length / MAX_ELEMENTS_PER_PAGE;
  const [cardLayout, setCardLayout] = useState<LayoutType>(LayoutType.BLOCKS);
  const [maxView, setMaxView] = useState<number>(3);

  const handleNavPage = (next: number) => {
    let nextPage = page + next;
    if (nextPage <= 0 || nextPage >= COUNT_SHOW_PAGES) return;

    if (nextPage !== 0) {
      setPage(nextPage);
    }
  };

  const handleChangePage = (page?: number) => {
    if (page !== undefined) {
      setPage(page);
    }
  };

  const handleShowMore = () => {
    setMaxView(maxView === 3 ? projects.length : 3);
  };

  const handleChangeCardLayout = (layout: LayoutType) => {
    setCardLayout(layout);
  };

  const variant = cardLayout === LayoutType.ROWS ? 'row' : 'block';

  return (
    <div className={styles.root}>
      <header className={styles.head}>
        <div className={styles.headNav}>
          <button
            className={clsx(
              styles.layoutBtn,
              cardLayout === LayoutType.ROWS && styles.layoutBtnActive
            )}
            onClick={() => handleChangeCardLayout(LayoutType.ROWS)}
          >
            <LayoutRowIcon />
          </button>
          <button
            className={clsx(
              styles.layoutBtn,
              cardLayout === LayoutType.BLOCKS && styles.layoutBtnActive
            )}
            onClick={() => handleChangeCardLayout(LayoutType.BLOCKS)}
          >
            <LayoutGridIcon />
          </button>
        </div>
        <div className={styles.headNav}>
          {/* <NavLink to="#" className={styles.btnView} onClick={handleShowMore}>
            <span>{maxView === 3 ? 'View All' : 'Show Less'}</span>
          </NavLink> */}
          <Button
            className={styles.btnNew}
            color="green"
            onClick={projectCreate.open.bind(null)}
          >
            <PlusIcon />
            <span>New Project</span>
          </Button>
          <Button
            className={styles.btnImport}
            color="orange"
            onClick={projectImport.open.bind(null)}
          >
            <PlusIcon />
            <span>Import project</span>
          </Button>
        </div>
      </header>
      <div className={styles.body}>
        <ul className={clsx(styles.list, variant === 'row' && styles.listRow)}>
          {projects
            .filter((val) => val.access !== 'hidden')
            .slice(
              page * MAX_ELEMENTS_PER_PAGE,
              page * MAX_ELEMENTS_PER_PAGE + MAX_ELEMENTS_PER_PAGE
            )
            .map((project, id) => (
              <ProjectCard
                className={styles.card}
                variant={variant}
                project={project}
                key={id}
              />
            ))}
        </ul>
      </div>
      <ReactPaginate
        className={styles.paginate}
        pageClassName={styles.paginatePage}
        activeClassName={styles.paginatePageActive}
        pageCount={Math.ceil(
          projects.filter((val) => val.access !== 'hidden').length / MAX_ELEMENTS_PER_PAGE
        )}
        forcePage={page}
        marginPagesDisplayed={0}
        pageRangeDisplayed={COUNT_SHOW_PAGES}
        breakLabel={false}
        onClick={({ nextSelectedPage }) => handleChangePage(nextSelectedPage)}
        previousLabel={<NavButton onClick={() => handleNavPage(-1)} />}
        nextLabel={<NavButton variant="next" onClick={() => handleNavPage(1)} />}
      />

      <PopupBox active={projectImport.active} onClose={projectImport.close}>
        <ProjectImport onClose={projectImport.close} fetch1={fetch1} />
      </PopupBox>
      <PopupBox active={projectCreate.active} onClose={projectCreate.close}>
        <ProjectCreate fetch1={fetch1} onClose={projectCreate.close} />
      </PopupBox>
    </div>
  );
};

export default Projects;
