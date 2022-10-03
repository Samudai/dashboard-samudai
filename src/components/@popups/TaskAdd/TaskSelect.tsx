import clsx from 'clsx';
import styles from 'components/payments/styles/CurrencySelect.module.scss';
import Select from 'ui/@form/Select/Select';
import { dynamicColumnType } from 'utils/helpers/KanbanHelper';

interface TaskSelectProps {
  className?: string;
  active: dynamicColumnType;
  columns: dynamicColumnType[];
  onChangeColumns: (project: dynamicColumnType) => void;
}

const TaskSelect: React.FC<TaskSelectProps> = ({
  active,
  columns,
  onChangeColumns,
  className,
}) => {
  return (
    <Select className={clsx(styles.root, className)} closeClickItem closeClickOuside>
      <Select.Button className={styles.btn} arrow>
        <div className={styles.content}>
          <p className={styles.name}>{active.name}</p>
        </div>
      </Select.Button>
      <Select.List className={styles.list}>
        {columns.map((cur) => (
          <Select.Item
            key={cur.name}
            className={styles.item}
            onClick={() => onChangeColumns(cur)}
          >
            <div className={styles.content}>
              <p className={styles.name}>{cur.name}</p>
            </div>
          </Select.Item>
        ))}
      </Select.List>
    </Select>
  );
};

export default TaskSelect;
