import { Task } from '@samudai_xyz/gateway-consumer-types';
import Popup from 'components/@popups/components/Popup/Popup';
import React from 'react';
import css from './projects-post-job.module.scss';

interface ProjectsPostJobProps {
    data: Task;
}

export const ProjectsPostJob: React.FC<ProjectsPostJobProps> = ({ data }) => {
    return (
        <Popup>ProjectsPostJob Component</Popup>
    );
}