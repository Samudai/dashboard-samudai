import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { AccessEnums, ProjectResponse } from '@samudai_xyz/gateway-consumer-types';
import { selectAccessList } from 'store/features/common/slice';
import { projectsList } from 'store/features/projects/projectSlice';
import usePopup from 'hooks/usePopup';
import { useTypedSelector } from 'hooks/useStore';
import { ProjectsList } from 'components/@pages/projects';
import { useFetchProjects } from 'components/@pages/projects/lib';
import ProjectCreate from 'components/@popups/ProjectCreate/ProjectCreate';
import ProjectImport from 'components/@popups/ProjectImport/ProjectImport';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import Loader from 'components/Loader/Loader';
import NotionPopup from 'components/UserProfile/ImportNotionIntegrate';
import Head from 'ui/head';
import css from './projects.module.scss';
import { useDaoType } from 'hooks/useDaoType';

const Forms: React.FC = () => {
    const [formsList, setFormsList] = useState<ProjectResponse[] | null>(null);

    const { isLoading, fetchProjects } = useFetchProjects();
    const projects = useTypedSelector(projectsList);
    const importModal = usePopup();
    const notionModal = usePopup();
    const createModal = usePopup();
    const { daoid } = useParams();
    const daoAccess = useTypedSelector(selectAccessList)?.[daoid!];
    const daoType = useDaoType();
    const navigate = useNavigate();

    const access = useMemo(
        () =>
            daoAccess?.includes(AccessEnums.AccessType.MANAGE_DAO) ||
            daoAccess?.includes(AccessEnums.AccessType.MANAGE_PROJECT),
        [daoid]
    );

    useEffect(() => {
        setFormsList(projects.filter((item) => item.project_type === 'investment') || []);
    }, [projects]);

    if (daoType !== 'Admin') {
        navigate(`/${daoid}/dashboard/1`);
    }

    if (isLoading || formsList === null) return <Loader />;

    return (
        <div className={css.projects} data-analytics-page="dao_projects">
            <Head
                breadcrumbs={[{ name: 'Workspace' }, { name: 'Forms' }]}
                dataParentId="dao_projects_page_header"
            >
                <div
                    className={css.projects_header}
                    data-analytics-parent="dao_projects_page_header_parent"
                >
                    <Head.Title title="Forms Summary" />
                </div>
            </Head>
            <div className={css.projects_content} data-analytics-parent="dao_projects_page_content">
                <div className="container">
                    {formsList.length === 0 && (
                        <div className={css.empty}>
                            <img className={css.empty_img} src="/img/roadmap.svg" alt="projects" />

                            <p className={css.empty_text}>
                                <span>All Forms appear in here.</span>
                                {access && <span>Create a Form and track.</span>}
                            </p>
                        </div>
                    )}

                    {formsList.length > 0 && (
                        <>
                            <ProjectsList
                                projects={formsList.filter((p) => p.pinned)}
                                maxShow={3}
                                isBoard
                                version="lite"
                            />

                            <div className={css.projects_projects}>
                                <ProjectsList
                                    projects={formsList.filter((p) => !p.pinned)}
                                    maxShow={6}
                                    isBoard
                                    view="block"
                                    type="form"
                                />
                            </div>
                        </>
                    )}
                </div>
            </div>

            <PopupBox
                active={importModal.active}
                onClose={importModal.close}
                children={<ProjectImport fetch1={fetchProjects} onClose={importModal.close} />}
            />
            <PopupBox
                active={notionModal.active}
                onClose={notionModal.close}
                children={<NotionPopup onClose={notionModal.close} />}
            />
            <PopupBox
                active={createModal.active}
                onClose={createModal.close}
                children={<ProjectCreate onClose={createModal.close} />}
            />
        </div>
    );
};

export default Forms;
