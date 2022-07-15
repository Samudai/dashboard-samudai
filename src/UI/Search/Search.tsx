import clsx from 'clsx';
import './Search.scss';

interface SearchProps {
  value: string;
  title?: string;
  className?: string;
  inputProps?: React.DetailedHTMLProps<React.InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>;
  controls?: JSX.Element;
}

const Search: React.FC<SearchProps> = ({
  title,
  value,
  className,
  inputProps,
  controls,
}) => {
  return (
    <div className={clsx('search', className)}>
      {title && <h5 className="search__title">{title}</h5>}
      <div className="search__field">
        <input
          {...inputProps}
          value={value}
          className="search__input"
          type="text"
        />
        {controls}
      </div>
    </div>
  );
};

export default Search;
