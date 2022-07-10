import clsx from 'clsx';
import './Progress.scss';

interface ProgressProps {
  percent: number;
  className?: string;
} 

const Progress: React.FC<ProgressProps> = ({ percent,  className }) => {
  return (
    <div className={clsx("progress", className)}>
      <span className="progress-line" style={{ width: `${percent}%` }}></span>
    </div>
  );
};

export default Progress;
