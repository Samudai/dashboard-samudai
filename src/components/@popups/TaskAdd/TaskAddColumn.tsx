import { useMemo, useState } from 'react';
import Select from 'react-select';
import {
  addColumnRequest,
  bulkTaskPositionUpdateRequest,
} from '../../../store/services/projects/model';
import Popup from '../components/Popup/Popup';
import PopupTitle from '../components/PopupTitle/PopupTitle';
import { ProjectColumn, Task } from '@samudai_xyz/gateway-consumer-types';
import {
  useAddColumnMutation,
  useBulkTaskPositionUpdateMutation,
} from 'store/services/projects/totalProjects';
import useInput from 'hooks/useInput';
import { paymentsSelectStyles } from 'components/@pages/payments/utils/selectStyles';
import PopupSubtitle from 'components/@popups/components/PopupSubtitle/PopupSubtitle';
import Button from 'ui/@buttons/Button/Button';
import Input from 'ui/@form/Input/Input';
import Radio from 'ui/@form/Radio/Radio';
import { toast } from 'utils/toast';
import styles from './TaskAdd.module.scss';
import { ProjectTasksWithColumn } from 'components/@pages/projects/lib';
import { getMemberId } from 'utils/utils';

interface ColumnAddProps {
  close?: () => void;
  status: ProjectTasksWithColumn<Task>[];
  columns: ProjectColumn[];
  id: string;
  setNewColumn?: any;
}

interface SelectOption {
  value: number;
  label: string;
}

const TaskAddColumn: React.FC<ColumnAddProps> = ({
  close: onClose,
  status,
  id,
  columns,
  setNewColumn,
}) => {
  const [addColumn] = useAddColumnMutation();
  const [bulkTaskPositionUpdate] = useBulkTaskPositionUpdateMutation();
  const [dropDown, setDropDown] = useState<SelectOption>({
    value: 0,
    label: 'Please Select',
  });
  const [name, setName] = useInput('');
  const [type, setType] = useState<string>('before');
  const member_id = getMemberId();

  const dropdownOptions = useMemo(() => {
    return columns.map(item => ({
      value: item.column_id,
      label: item.name
    }))
  }, [columns]);

  const handleSubmit = () => {
    if (name === '') {
      return toast('Attention', 5000, 'Please enter a valid column name', '')();
    }
    if (dropDown.value === 0) {
      return toast('Attention', 5000, 'Please select a column', '')();
    }

    const output = [];
    let updatedTasks: any = [];

    if (type === 'before') {
      output.push({
        name: name,
        column_id: dropDown.value,
      });
      status?.forEach((i) => {
        if (i.column.column_id < dropDown.value) {
          output.push({
            name: i.column.name,
            column_id: i.column.column_id,
          });
        } else {
          output.push({
            name: i.column.name,
            column_id: i.column.column_id + 1,
          });
        }
      });

      const allTasks = status.map((i) => i.items).flat();

      updatedTasks = allTasks.map((i) => {
        return {
          col: i.col < dropDown.value ? i.col : i.col + 1,
          task_id: i.task_id,
          updated_by: member_id,
        };
      });
    } else {
      output.push({
        name: name,
        column_id: dropDown.value + 1,
      });
      status?.forEach((i) => {
        if (i.column.column_id <= dropDown.value) {
          output.push({
            name: i.column.name,
            column_id: i.column.column_id,
          });
        } else {
          output.push({
            name: i.column.name,
            column_id: i.column.column_id + 1,
          });
        }
      });

      const allTasks = status.map((i) => i.items).flat();

      updatedTasks = allTasks.map((i) => {
        return {
          col: i.col <= dropDown.value ? i.col : i.col + 1,
          task_id: i.task_id,
          updated_by: member_id,
        };
      });
    }

    const payloadColumns: addColumnRequest = {
      projectId: id,
      columns: output,
      updatedBy: member_id,
      totalCol: output.length,
    };
    
    const payloadTasks: bulkTaskPositionUpdateRequest = {
      tasks: updatedTasks,
    };

    addColumn(payloadColumns)
      .unwrap()
      .then((res: any) => {
        toast('Success', 5000, 'New column added successfully', '')();
        onClose?.();
      })
      .catch((err: any) => {
        toast('Success', 5000, 'Failed to add new column', err?.data?.message)();
      });

    bulkTaskPositionUpdate(payloadTasks!)
      .unwrap()
      .then((res: any) => {
        if (setNewColumn) setNewColumn(true);
        onClose?.();
      })
      .catch((err: any) => {
        toast('Success', 5000, 'Failed to update tasks', err?.data?.message)();
      });
  }

  const handleDropDown = (item: SelectOption) => {
    setDropDown(item);
  };

  const handleRadio = (value: string) => {
    setType(value);
  };

  return (
    <Popup className={styles.root}>
      <PopupTitle
        icon="/img/icons/file.png"
        title={
          <>
            <strong>Add </strong>Column
          </>
        }
      />

      <Input
        className={styles.firstInput}
        value={name}
        placeholder="Column Name"
        onChange={setName}
      />
      <div style={{ marginBottom: '10px' }}>
        <PopupSubtitle text="Select Position to add" className={styles.subtitle} />
      </div>
      <div style={{ display: 'flex', color: 'white' }}>
        <div style={{ marginRight: '10px' }}>
          <Radio
            value="before"
            checked={type === 'before' ? true : false}
            onChange={() => handleRadio('before')}
          />
        </div>
        <div style={{ marginRight: '10px' }}>Before</div>
        <div style={{ marginRight: '10px' }}>
          <Radio
            value="before"
            checked={type === 'after' ? true : false}
            onChange={() => handleRadio('after')}
          />
        </div>
        <div>After</div>
      </div>
      <div style={{ marginBottom: '10px' }}>
        <PopupSubtitle text="Select Column" className={styles.subtitle} />
      </div>
      <Select
        value={dropDown}
        options={dropdownOptions}
        styles={paymentsSelectStyles}
        onChange={(e) => handleDropDown(e!)}
        formatOptionLabel={(data: any) => (
          <>
            <div className="payments-select__content" style={{ color: 'white' }}>
              <p className="payments-select__text">{data.label}</p>
            </div>
          </>
        )}
      />
      <Button color="orange" className={styles.submit} onClick={handleSubmit}>
        <span>Add Column</span>
      </Button>
    </Popup>
  );
};

export default TaskAddColumn;
