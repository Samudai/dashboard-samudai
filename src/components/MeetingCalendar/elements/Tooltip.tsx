import { Dayjs } from 'dayjs';
import React, { useEffect, useRef } from 'react';
import { CSSTransition } from 'react-transition-group';
import ClockIcon from 'ui/SVG/ClockIcon';
import VideoIcon from 'ui/SVG/VideoIcon';
import styles from '../styles/Tooltip.module.scss';

interface TooltipProps {
  active?: boolean;
  data: Dayjs | null;
}

const Tooltip: React.FC<TooltipProps> = ({ active, data }) => {
  const ref = useRef<HTMLDivElement>(null);

  const mouseMove = (e: MouseEvent) => {
    const element = ref.current;

    if (element) {
      const coords = element.getBoundingClientRect();

      let top = e.clientY - coords.height / 2;
      let left = e.clientX + 30;

      Object.assign(element.style, {
        top: top + 'px',
        left: left + 'px',
      });
    }
  };

  useEffect(() => {
    window.addEventListener('mousemove', mouseMove);
    return () => {
      window.removeEventListener('mousemove', mouseMove);
    };
  });

  return (
    <CSSTransition
      in={active}
      timeout={200}
      classNames="mc-tooltip"
      unmountOnExit
      mountOnEnter
    >
      <div className={styles.root} ref={ref}>
        <div className={styles.icon}>
          <img src="/img/icons/user-laptop.png" alt="icon" />
        </div>
        <div className={styles.content}>
          <h3 className={styles.title}>Google job interview</h3>
          <ul className={styles.info}>
            <li className={styles.infoItem}>
              <VideoIcon className={styles.infoIcon} />
              <p className={styles.infoValue}>Zoom meeting</p>
            </li>
            <li className={styles.infoItem}>
              <ClockIcon className={styles.infoIcon} />
              <p className={styles.infoValue}><strong>09.00</strong> am</p>
            </li>
          </ul>
        </div>
      </div>
    </CSSTransition>
  );
};

export default Tooltip;
