import React, { useEffect, useRef, useState } from 'react';
import cn from 'classnames';
import ArrowLeft from '@ui/SVG/ArrowLeft';
import { getDiscussionCircleBackground } from './disussionHelpers';
import DiscussionsMessage from './DiscussionsMessage';

const DiscussionsItem = ({ room, messages = [] }, id) => {
  const mainRef = useRef();
  const contentRef = useRef();
  const [active, setActive] = useState(false);

  const onClickBtn = () => {
    setActive(!active);
  };

  const onClickOutside = ({ target }) => {
    if((target.closest('.discussions-item') !== mainRef.current) && active) {
      setActive(false);
    }
  };

  useEffect(() => {
    const contentEl = contentRef.current;
    contentEl.style.height = active ? `${contentEl.scrollHeight}px` : 0;
    window.addEventListener("click", onClickOutside);
    return () => window.removeEventListener("click", onClickOutside);
  }, [active]);

  return (
    <li className={cn("discussions-item", {active})} ref={mainRef} key={room}>
      <div className="discussions-item__wrapper">
        <button className="discussions-item__btn" onClick={onClickBtn}>
          <span className="discussions-item__btn-circle" style={getDiscussionCircleBackground(id)}></span>
          <p className="discussions-item__btn-topic">{room}</p>
          <div className="discussions-item__btn-arrow">
            <ArrowLeft />
          </div>
        </button>
        <div className="discussions-item__messages" ref={contentRef}>
          <ul className="discussions-item__messages-list">{messages.map(DiscussionsMessage)}</ul>
        </div>
      </div>
    </li>
  );
};

export default DiscussionsItem;
