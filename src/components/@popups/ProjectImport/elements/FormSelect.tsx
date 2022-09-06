import clsx from 'clsx';
import Select from 'ui/@form/Select/Select';
import styles from '../styles/FormSelect.module.scss';

interface FormSelectProps {
  active: string;
  items: string[];
  rounded?: boolean;
  onClick: (item: string) => void;
}

const FormSelect: React.FC<FormSelectProps> = ({ active, items, rounded, onClick }) => {
  return (
    <Select className={clsx(styles.select, rounded && styles.selectRounded)} closeClickItem closeClickOuside>
      <Select.Button className={styles.selectBtn} arrow>
        <p className={styles.name}>{active}</p>
      </Select.Button>
      <Select.List className={styles.selectList}>
        {items.map((item) => (
          <Select.Item
            key={item}
            className={styles.selectItem}
            onClick={() => onClick(item)}
          >
            <p className={styles.name}>{item}</p>
          </Select.Item>
        ))}
      </Select.List>
    </Select>
  );
};

export default FormSelect;
