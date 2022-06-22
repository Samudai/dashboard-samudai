import React, { useEffect, useRef } from 'react';
import { draw } from './CircleProgressBar';

const areEqual = (prevProps, nextProps) => {
  return JSON.stringify(prevProps) === JSON.stringify(nextProps);
};

const ProgressBar = React.memo(({ className, data, ...props }) => {
  const canvasRef = useRef();

  useEffect(() => {
    draw(canvasRef.current, data);
  }, [data]);

  return (
    <canvas
      {...props}
      className={className}
      ref={canvasRef}
    ></canvas>
  );
}, areEqual);

export default ProgressBar;
