import React, { useCallback, useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import styles from './InputRange.module.scss';

interface InputRangeValues {
  min: number;
  max: number;
}

interface InputRangeProps {
  min: number;
  max: number;
  valueMin: number;
  valueMax: number;
  className?: string;
  beforeNode?: (values: InputRangeValues) => JSX.Element;
  afterNode?: (values: InputRangeValues) => JSX.Element;
  onChange: (values: InputRangeValues) => void;
}

const InputRange: React.FC<InputRangeProps> = ({
  min,
  max,
  valueMin,
  valueMax,
  className,
  onChange,
  beforeNode,
  afterNode,
}) => {
  const minValRef = useRef(min);
  const maxValRef = useRef(max);
  const range = useRef<HTMLDivElement>(null);

  // Convert to percentage
  const getPercent = useCallback(
    (value: number) => Math.round(((value - min) / (max - min)) * 100),
    [min, max]
  );

  // Set width of the range to decrease from the left side
  useEffect(() => {
    const minPercent = getPercent(Math.max(valueMin, minValRef.current));
    const maxPercent = getPercent(maxValRef.current);

    if (range.current) {
      range.current.style.left = `${minPercent}%`;
      range.current.style.width = `${maxPercent - minPercent}%`;
    }
  }, [valueMin, getPercent]);

  // Set width of the range to decrease from the right side
  useEffect(() => {
    const minPercent = getPercent(Math.max(valueMin, minValRef.current));
    const maxPercent = getPercent(Math.min(valueMax, maxValRef.current));

    if (range.current) {
      range.current.style.width = `${maxPercent - minPercent}%`;
    }
  }, [valueMax, getPercent]);

  return (
    <div className={clsx(styles.root, className)}>
      {beforeNode?.({ min: valueMin, max: valueMax })}
      <div className={styles.wrapper}>
        <input
          type="range"
          min={min}
          max={max}
          value={valueMin}
          onChange={(event) => {
            const value = Math.min(Number(event.target.value), valueMax - 1);
            minValRef.current = value;
            onChange({ min: value, max: valueMax })
          }}
          className={clsx(styles.thumb, styles.thumbLeft)}
          style={{ zIndex: valueMin > max - 100 ? '5' : '' }}
        />
        <input
          type="range"
          min={min}
          max={max}
          value={valueMax}
          onChange={(event) => {
            const value = Math.max(Number(event.target.value), valueMin + 1);
            maxValRef.current = value;
            onChange({ min: valueMin, max: value })
          }}
          className={clsx(styles.thumb, styles.thumbRight)}
        />

        <div className={styles.slider}>
          <div className={styles.sliderTrack} />
          <div ref={range} className={styles.sliderRange} />
        </div>
      </div>
      {afterNode?.({ min: valueMin, max: valueMax })}
    </div>
  );
};

export default InputRange;
