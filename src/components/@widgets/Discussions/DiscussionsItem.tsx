import { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import ArrowLeftIcon from 'ui/SVG/ArrowLeftIcon';
import DiscussionsMessage from './DiscussionsMessage';

const DiscussionsItem: React.FC<any> = ({ room, messages = [] }) => {
  const [active, setActive] = useState<boolean>(false);
  const mainRef = useRef<HTMLLIElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const onClickBtn = () => {
    setActive(!active);
  };

  const onClickOutside = (event: MouseEvent) => {
    const target = event.target as Element;
    if (target.closest('.discussions-item') !== mainRef.current && active) {
      setActive(false);
    }
  };

  useEffect(() => {
    const contentEl = contentRef.current;
    if (contentEl) {
      contentEl.style.height = `${active ? contentEl.scrollHeight : 0}px`;
    }
    window.addEventListener('click', onClickOutside);
    return () => window.removeEventListener('click', onClickOutside);
  }, [active]);

  return (
    <li className={clsx('discussions-item', { active })} ref={mainRef}>
      <div className="discussions-item__wrapper">
        <button className="discussions-item__btn" onClick={onClickBtn}>
          <span className="discussions-item__btn-circle"></span>
          <p className="discussions-item__btn-topic">{room}</p>
          <div className="discussions-item__btn-arrow">
            <ArrowLeftIcon />
          </div>
        </button>
        <div className="discussions-item__messages" ref={contentRef}>
          <ul className="discussions-item__messages-list">
            {messages.map(DiscussionsMessage)}
          </ul>
        </div>
      </div>
    </li>
  );
};

export default DiscussionsItem;
