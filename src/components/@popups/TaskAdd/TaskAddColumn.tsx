import { useEffect, useState } from 'react';
import Select from 'react-select';
import { dropdownIndicatorCSS } from 'react-select/dist/declarations/src/components/indicators';
import {
  addColumnRequest,
  bulkTaskPositionUpdateRequest,
  updateColumnHeadsRequest,
} from '../../../store/services/projects/model';
import { bulkResponsePositionUpdateRequest } from '../../../store/services/projects/model';
import Popup from '../components/Popup/Popup';
import PopupTitle from '../components/PopupTitle/PopupTitle';
import { ProjectColumn, Task, TaskResponse } from '@samudai_xyz/gateway-consumer-types';
import { selectActiveDao } from 'store/features/common/slice';
import {
  useAddColumnMutation,
  useBulkResponsePositionUpdateMutation,
  useBulkTaskPositionUpdateMutation,
} from 'store/services/projects/totalProjects';
import useInput from 'hooks/useInput';
import { useTypedSelector } from 'hooks/useStore';
import { paymentsSelectStyles } from 'components/@pages/payments/utils/selectStyles';
import PopupSubtitle from 'components/@popups/components/PopupSubtitle/PopupSubtitle';
import Button from 'ui/@buttons/Button/Button';
import Input from 'ui/@form/Input/Input';
import Radio from 'ui/@form/Radio/Radio';
import { dynamicColumnType } from 'utils/helpers/KanbanHelper';
import { toast } from 'utils/toast';
import styles from './TaskAdd.module.scss';
import { ProjectTasksWithColumn } from 'components/@pages/projects/lib';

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
  const [bulkResponsePositionUpdate] = useBulkResponsePositionUpdateMutation();
  const [dropDown, setDropDown] = useState<SelectOption>({
    value: 0,
    label: 'Please Select',
  });
  const [name, setName] = useInput('');
  const [type, setType] = useState<string>('before');
  const [addRemove, setAddRemove] = useState<string>('add');

  const getDropdownOptions = () => {
    return columns.map(item => ({
      value: item.column_id,
      label: item.name
    }))
  };

  const [selectOptions, setSelectOptions] = useState<SelectOption[]>(
    getDropdownOptions()
  );

  const handleSubmit = () => {
    if (
      (addRemove === 'add' && name === '') ||
      type === '' ||
      (dropDown.value === 0 && addRemove === 'remove')
    ) {
      return toast('Failure', 5000, 'Please fill all fields', 'Please fill all fields')();
    } else if (addRemove === 'remove' && status.length === 2) {
      return toast(
        'Failure',
        5000,
        `Can't Remove any more columns`,
        `Can't remove any more columns`
      )();
    } else if (addRemove === 'remove' && status[dropDown.value - 1].items.length !== 0) {
      return toast(
        'Failure',
        5000,
        `Can't Remove this column`,
        `Please make sure there are no tasks in this column`
      )();
    } else {
      const output = [];
      let updatedTasks: any = [];
      let newIndex = 0;
      const localData = localStorage.getItem('signUp');
      const parsedData = JSON.parse(localData!);
      const member_id = parsedData?.member_id;

      if (addRemove === 'add') {
        if (type === 'before') {
          if (dropDown.value === 0) {
            newIndex = 0;
            output.push({
              name,
              column_id: dropDown.value + 1,
            });
            status?.forEach((i) => {
              output.push({
                name: i.column.name,
                column_id: i.column.column_id + 1,
              });
            });
          } else {
            status?.forEach((i) => {
              if (i.column.column_id < dropDown.value) {
                output.push({
                  name: i.column.name,
                  column_id: i.column.column_id,
                });
              } else if (i.column.column_id === dropDown.value) {
                output.push({
                  name: name,
                  column_id: i.column.column_id,
                });
                newIndex = i.column.column_id;
                output.push({
                  name: i.column.name,
                  column_id: i.column.column_id + 1,
                });
              } else {
                output.push({
                  name: i.column.name,
                  column_id: i.column.column_id + 1,
                  member_id,
                });
              }
            });
          }
        } else if (type === 'after') {
          if (dropDown.value === status.length) {
            status?.forEach((i) => {
              output.push({
                name: i.column.name,
                column_id: i.column.column_id,
              });
            });
            output.push({
              name,
              column_id: dropDown.value + 1,
            });
            newIndex = status.length + 1;
          } else {
            status?.forEach((i) => {
              if (i.column.column_id < dropDown.value) {
                output.push({
                  name: i.column.name,
                  column_id: i.column.column_id,
                });
              } else if (i.column.column_id === dropDown.value) {
                output.push({
                  name: i.column.name,
                  column_id: i.column.column_id,
                });
                output.push({
                  name: name,
                  column_id: i.column.column_id + 1,
                });
                newIndex = i.column.column_id + 1;
              } else {
                output.push({
                  name: i.column.name,
                  column_id: i.column.column_id + 1,
                });
              }
            });
          }
        }

        const allTasks = status.map((i) => i.items).flat();
        updatedTasks = allTasks!.map((i) => {
          if (i.col < newIndex) {
            return {
              col: i.col,
              response_id: i.response_id,
              updated_by: member_id,
            };
          } else {
            return {
              col: i.col + 1,
              response_id: i.response_id,
              updated_by: member_id,
            };
          }
        });
      } else if (addRemove === 'remove') {
        // if()
        status?.forEach((i, index) => {
          if (i.column.column_id < dropDown.value) {
            output.push({
              name: i.column.name,
              column_id: index + 1,
            });
          }
          if (i.column.column_id > dropDown.value) {
            output.push({
              name: i.column.name,
              column_id: index,
            });
          }
        });

        const allTasks = status.map((i) => i.items).flat();
        updatedTasks = allTasks!.map((i) => {
          if (i.col < dropDown.value) {
            return {
              col: i.col,
              response_id: i.response_id,
              updated_by: member_id,
            };
          } else {
            return {
              col: i.col - 1,
              response_id: i.response_id,
              updated_by: member_id,
            };
          }
        });
      }

      console.log(updatedTasks);
      const payloadColumns: addColumnRequest = {
        projectId: id,
        columns: output,
        updatedBy: member_id,
        totalCol: output.length,
      };
      const payloadTasks: bulkResponsePositionUpdateRequest = {
        taskFormResponses: updatedTasks,
      };

      console.log(payloadColumns);
      addColumn(payloadColumns)
        .unwrap()
        .then((res: any) => {
          console.log(res);
          onClose?.();
        })
        .catch((err: any) => {
          console.log(err);
        });

      bulkResponsePositionUpdate(payloadTasks!)
        .unwrap()
        .then((res: any) => {
          console.log(res);
          if (setNewColumn) setNewColumn(true);
          onClose?.();
        })
        .catch((err: any) => {
          console.log(err);
        });
    }
  };

  const handleDropDown = (item: SelectOption) => {
    setDropDown(item);
    console.log(item);
  };

  const handleRadio = (value: string) => {
    setType(value);
  };

  const handleAddCheck = (value: string) => {
    setAddRemove(value);
  };

  return (
    <Popup className={styles.root}>
      <PopupTitle
        icon="/img/icons/file.png"
        title={
          <>
            <strong>Edit </strong>Column
          </>
        }
      />
      <div style={{ marginBottom: '10px' }}>
        <PopupSubtitle
          text="Select the operation you want to perform"
          className={styles.subtitle}
        />
      </div>
      <div style={{ display: 'flex', color: 'white' }}>
        <div style={{ marginRight: '10px' }}>
          <Radio
            value="before"
            checked={addRemove === 'add' ? true : false}
            onChange={() => handleAddCheck('add')}
          />
        </div>
        <div style={{ marginRight: '10px' }}>Add</div>
        <div style={{ marginRight: '10px' }}>
          <Radio
            value="before"
            checked={addRemove === 'remove' ? true : false}
            onChange={() => handleAddCheck('remove')}
          />
        </div>
        <div>Remove</div>
      </div>

      {addRemove === 'add' ? (
        <>
          <div style={{ marginBottom: '10px' }}>
            <PopupSubtitle
              text="Name the column you want to add"
              className={styles.subtitle}
            />
          </div>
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
          {/* <ul className={styles.row} data-row-first> */}
          <div style={{ marginBottom: '10px' }}>
            <PopupSubtitle text="Select Column" className={styles.subtitle} />
          </div>
          <Select
            value={dropDown}
            options={selectOptions}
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

          {/* </ul> */}
          <Button color="orange" className={styles.submit} onClick={handleSubmit}>
            <span>Add Column</span>
          </Button>
        </>
      ) : (
        <>
          {/* <PopupSubtitle text="Select Column to remove" className={styles.subtitle} /> */}
          {/* <ul className={styles.row} data-row-first> */}
          {/* <li className={styles.colRight}> */}
          <div style={{ marginBottom: '10px' }}>
            <PopupSubtitle text="Select Column to remove" className={styles.subtitle} />
          </div>
          <Select
            value={dropDown}
            options={selectOptions}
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
          {/* <Select
                value={dropDown}
                options={selectOptions}
                onChange={(e) => handleDropDown(e!)}
              /> */}
          {/* </li> */}
          {/* </ul> */}

          <Button color="orange" className={styles.submit} onClick={handleSubmit}>
            <span>Remove Column</span>
          </Button>
        </>
      )}
    </Popup>
  );
};

export default TaskAddColumn;
