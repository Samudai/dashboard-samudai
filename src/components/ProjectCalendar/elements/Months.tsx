import { Dayjs } from 'dayjs';
import React from 'react';
import { IProject } from 'root/@types/Project';
import styles from '../styles/Months.module.scss';

interface MonthsProps {
  projects: IProject[];
  month: Dayjs;
}

const Months: React.FC<MonthsProps> = ({ month, projects }) => {

  return (
    <React.Fragment>
    </React.Fragment>
  );
};

export default Months;
