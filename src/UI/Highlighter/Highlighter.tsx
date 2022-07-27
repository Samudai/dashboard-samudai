import React from 'react';
import { splitter } from './deps/splitter';
import './Highlighter.scss';

interface HighlighterProps {
  highlightClass?: string;
  text: string;
  search: string | RegExp;
}

const Highlighter: React.FC<HighlighterProps> = ({
  text,
  search,
  highlightClass,
}) => {
  const { partials, highlight } = splitter(text, search);

  return (
    <React.Fragment>
      {highlight && partials
        ? partials.map((part, id, arr) => (
            <React.Fragment>
              {part}
              {id < arr.length - 1 && (
                <span className={highlightClass}>{highlight}</span>
              )}
            </React.Fragment>
          ))
        : text}
    </React.Fragment>
  );
};

export default Highlighter;
