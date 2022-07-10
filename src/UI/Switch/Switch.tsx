import React from 'react';
import cn from 'classnames';
import './Switch.scss';

type SwitchProps = React.HTMLAttributes<any> & {
  className?: string;
  component?: keyof JSX.IntrinsicElements;
  active: boolean;
}

const Switch: React.FC<SwitchProps> = ({ className, component, active, ...props }) => {
  const Component = component ?? "button";
  return (
    <Component className={cn('switch', className, { active })}  {...props}>
      <div className="switch__track">
        <span className="switch__thumb"></span>
        <span className="switch__thumb switch__thumb_hidden"></span>
      </div>
    </Component>
  );
};

export default Switch;
