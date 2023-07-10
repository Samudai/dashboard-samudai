import clsx from 'clsx';
import MarkIcon from 'ui/SVG/MarkIcon';
import './Checkbox.scss';

interface CheckboxProps {
    className?: string;
    active: boolean;
    value?: any;
    mark?: boolean;
    variant?: 'filled' | 'outlined';
    onClick?: (value: any) => void;
}

const Checkbox: React.FC<CheckboxProps> = ({
    value,
    active,
    variant,
    onClick,
    mark,
    className,
}) => {
    const onChecked = () => {
        if (onClick) {
            onClick(value);
        }
    };
    return (
        <div
            className={clsx(
                'ui-checkbox', 
                { 
                  '--checked': active,
                  '--mark': mark, 
                }, 
                variant || 'filled', 
                className
            )}
            onClick={onChecked}
        >
            <MarkIcon />
        </div>
    );
};

export default Checkbox;
